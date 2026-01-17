# Reflection Questions

# 1. Why is it beneficial to separate your routes, models, and database connection into different directories?

Its beneficial to separate routes, models, and database connection because putting all of your code into the main server.js file would quickly get unorganized and have too many lines of code.

# 2. What is the difference between PUT and PATCH HTTP methods, and which one does your PUT /:id endpoint more closely resemble?

PUT means to replace the entire code in the file with another source of code. PATCH means to replace only specific details and leave everything as it is. My PUT endpoint more closely resembles PATCH.


# 3. In the DELETE route, what is a good practice for the response you send back to the client after a successful deletion? Should you send the deleted object, a simple success message, or something else? Why?

You should send confirmation that the item deleted with the object that was deleted. I think you should send the deleted object and a simple confirmation message.