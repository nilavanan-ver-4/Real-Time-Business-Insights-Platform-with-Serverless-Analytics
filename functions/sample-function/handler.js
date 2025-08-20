module.exports = async (event, context) => {
    try {
        const requestBody = JSON.parse(event.body);
        
        // Process the request body and perform necessary actions
        // For example, you might want to log the transaction or perform some calculations
        
        const response = {
            statusCode: 200,
            body: JSON.stringify({
                message: 'Function executed successfully',
                data: requestBody // Echoing back the received data for demonstration
            }),
        };
        
        return response;
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: 'An error occurred',
                error: error.message,
            }),
        };
    }
};