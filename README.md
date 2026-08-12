# Indian Postal Pincode Lookup App

A web application built with React that retrieves post office details for a 6-digit Indian Postal Code using the Indian Postal Pincode API, featuring real-time filtering, 6-digit validation, custom CSS loader, and empty search result handling for AccioJob project evaluation.

## 🔗 Submission Links
- **GitHub Repository**: [https://github.com/ARAVINTH0022/pincode-lookup-app](https://github.com/ARAVINTH0022/pincode-lookup-app)
- **Live Deployed App**: [https://aravinth0022.github.io/pincode-lookup-app/](https://aravinth0022.github.io/pincode-lookup-app/)

## ✨ Marking Scheme Requirements & Features (100 Marks)
1. **Fetching API Data on Button Click (25 Marks)**: Form submit / "Lookup" button triggers GET request to `https://api.postalpincode.in/pincode/${pincode}`.
2. **UI & Card Layout (25 Marks)**: Card layout matching Figma design displaying Post Office Name, Pincode, District, and State.
3. **Real-time Filter Functionality (15 Marks)**: Filter input field updates post office cards dynamically in real-time as the user types. Handles empty filter results by displaying `"Couldn’t find the postal data you’re looking for…"`.
4. **Custom CSS Loader (10 Marks)**: Displays a custom CSS spinner loader during API fetch execution.
5. **Use of `useState` Hook (15 Marks)**: Manages state for pincode, post offices array, filter query, loading, error messages, and search metadata.
6. **Error Handling (10 Marks)**: Validates 6-digit pincode before API fetch (displays red error if not 6 digits) and handles API error responses gracefully.
