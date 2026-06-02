A simple URL shortening service that takes in a valid URL and returns a shortend URL, redirecting the user to the original URL.

Also, keeps a track of total visits on the URL.

Routes

POST/URL - Generates a new short URL and returns the shortend URL.

GET/:id - Redirects the user to the original URL.

GET/URL/analytics/:id - Returns the clicks for the provided short id.