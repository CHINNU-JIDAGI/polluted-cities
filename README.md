//about token generation
When user logs in using username and password, access token and refresh token will be generated and returned in the response.
Access token usually stored in localstorage.
Refresh token usually stored in httpOnly cookie.
Here as we are accessing GET/ cities endpoint, we need to include the access token in the request headers.
There should be one api to validate access token, here we don't have that route, so assuming refresh token as xyz456, to access route /cities, we are generating access token everytime using refresh token and sending response.

//To validate city names
I am using function which ignores uppercase in middle of city name.
City name where all words are valid (no uppercase in the middle of a word).

//Running application
npm install
npm start