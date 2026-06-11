// Simple Login Function
// Used to demonstrate Jest Unit Testing

function login(email, password) {

    // Check whether userid&password are valid

    if (

        email === "admin@gmail.com"

        &&

        password === "1234"

    ) {

        return true;

    }

    // Invalid credentials

    return false;

}
// Positive Test Case
// Expected Result : PASS

test(

    "Valid Login Test",

    () => {

        expect(

            login(

                "admin@gmail.com",

                "1234"

            )

        ).toBe(true);

    }

);

// Negative Test Case
// Expected Result : PASS
// (Function should reject invalid user)

test(

    "Invalid Login Test",

    () => {

        expect(

            login(

                "abc@gmail.com",

                "xyz"

            )

        ).toBe(false);

    }

);