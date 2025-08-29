const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// 🚨 IMPORTANT: UPDATE THESE WITH YOUR ACTUAL DETAILS 🚨
const USER_DETAILS = {
    full_name: "raja_varshini", 
    birth_date: "17032005", 
    email: "rajavarshini822@gmail.com", 
    roll_number: "22BCT0375" 
};

// Helper function to check if a character is a number
function isNumber(char) {
    return !isNaN(char) && !isNaN(parseFloat(char));
}

// Helper function to check if a character is an alphabet
function isAlphabet(char) {
    return /^[a-zA-Z]$/.test(char);
}

// Helper function to check if a character is a special character
function isSpecialCharacter(char) {
    return !isNumber(char) && !isAlphabet(char);
}

// Helper function to process concatenation string
function createConcatString(alphabets) {
    // Extract all individual characters from alphabet strings
    let allChars = [];
    
    alphabets.forEach(item => {
        if (typeof item === 'string') {
            for (let char of item) {
                if (isAlphabet(char)) {
                    allChars.push(char.toLowerCase());
                }
            }
        }
    });
    
    // Reverse the array
    allChars.reverse();
    
    // Apply alternating caps (first char uppercase, second lowercase, etc.)
    let result = '';
    for (let i = 0; i < allChars.length; i++) {
        if (i % 2 === 0) {
            result += allChars[i].toUpperCase();
        } else {
            result += allChars[i].toLowerCase();
        }
    }
    
    return result;
}

// POST /bfhl route - Main API endpoint
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input: data should be an array"
            });
        }

        // Initialize arrays
        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;

        // Process each item in the data array
        data.forEach(item => {
            const itemStr = String(item);
            
            // Check if it's a number (could be multi-digit)
            if (isNumber(itemStr)) {
                const num = parseInt(itemStr);
                sum += num;
                
                if (num % 2 === 0) {
                    even_numbers.push(itemStr);
                } else {
                    odd_numbers.push(itemStr);
                }
            }
            // Check if it's purely alphabetic (could be multi-character)
            else if (/^[a-zA-Z]+$/.test(itemStr)) {
                alphabets.push(itemStr.toUpperCase());
            }
            // Check if it contains only special characters
            else if (!/[a-zA-Z0-9]/.test(itemStr)) {
                special_characters.push(itemStr);
            }
            // Mixed content - process character by character
            else {
                for (let char of itemStr) {
                    if (isNumber(char)) {
                        const num = parseInt(char);
                        sum += num;
                        
                        if (num % 2 === 0) {
                            even_numbers.push(char);
                        } else {
                            odd_numbers.push(char);
                        }
                    } else if (isAlphabet(char)) {
                        alphabets.push(char.toUpperCase());
                    } else {
                        special_characters.push(char);
                    }
                }
            }
        });

        // Create concatenation string
        const concat_string = createConcatString(alphabets);

        // Prepare response
        const response = {
            is_success: true,
            user_id: `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`,
            email: USER_DETAILS.email,
            roll_number: USER_DETAILS.roll_number,
            odd_numbers: odd_numbers,
            even_numbers: even_numbers,
            alphabets: alphabets,
            special_characters: special_characters,
            sum: sum.toString(), // Return sum as string
            concat_string: concat_string
        };

        res.status(200).json(response);

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// GET /bfhl route (optional - for testing)
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Health check route
app.get('/', (req, res) => {
    res.json({
        message: "VIT Full Stack API is running! 🚀",
        endpoints: {
            POST: "/bfhl - Main API endpoint",
            GET: "/bfhl - Operation code"
        },
        user_id: `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${3000}`);
    console.log(`📡 Test your API at: http://localhost:${3000}/bfhl`);
    console.log(`👤 User ID: ${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`);
});

module.exports = app;
