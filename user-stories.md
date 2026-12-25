# Smart System for Furniture # Smart System for Furniture Recommendation
## User Stories and Acceptance Criteria

### User Story 1: User Registration (Sign Up)
**As a** new user,  
**I want to** create an account by entering my username, email, and password,  
**So that** I can register and access the Smart System for Furniture Recommendation.

**Acceptance Criteria:**
- The registration screen must contain username, email, and password fields.
- The user must be able to submit the registration form.
- The system must validate the entered information.
- Appropriate error messages must appear for invalid or missing information.
- A registered user must be able to navigate to the login screen.

### User Story 2: User Login
**As a** registered user,  
**I want to** log in using my email and password,  
**So that** I can securely access my furniture recommendation application.

**Acceptance Criteria:**
- The login screen must contain email and password fields.
- The system must validate login credentials.
- Valid credentials must allow the user to access the home screen.
- Invalid credentials must display an appropriate error message.
- A signup link must be available for new users.

### User Story 3: Home Screen and Furniture Categories
**As a** user,  
**I want to** view furniture categories and available furniture products on the home screen,  
**So that** I can easily explore furniture options according to my needs.

**Acceptance Criteria:**
- The home screen must display the application logo and name.
- Furniture categories such as Sofa, Bed, Chair, Table, and Wardrobe must be available.
- Furniture products must be displayed with images, names, and prices.
- A search option must allow users to find furniture.
- Users must be able to navigate to product details and other application screens.

### User Story 4: Furniture Details and Product Navigation
**As a** user,  
**I want to** view detailed information about selected furniture,  
**So that** I can understand its features before making a selection.

**Acceptance Criteria:**
- Each furniture product must have a detail screen.
- The detail screen must display the product image and name.
- Product price, category, material, color, and dimensions must be displayed where available.
- A description of the furniture must be provided.
- Users must be able to navigate back to the home screen.
- Users must be able to add or remove products from their favorites.

### User Story 5: Favorites and Local Data Persistence
**As a** user,  
**I want to** save my favorite furniture products,  
**So that** I can access my preferred furniture whenever I open the application.

**Acceptance Criteria:**
- Users must be able to add furniture to their favorites.
- Users must be able to remove products from their favorites.
- A dedicated favorites screen must display saved furniture.
- Favorite data must be stored using local storage.
- Saved favorites must remain available after closing and reopening the application.

### User Story 6: External API Integration
**As a** user,  
**I want to** access furniture-related information retrieved from an external API,  
**So that** I can view updated information within the application.

**Acceptance Criteria:**
- The application must connect to an external API.
- The application must retrieve data through an API request.
- Retrieved information must be displayed in the application interface.
- A loading indicator must be displayed while data is being fetched.
- Appropriate error messages must appear if the API request fails.
- The application must handle unavailable or empty API responses.

### User Story 7: Settings Menu and Navigation
**As a** user,  
**I want to** access a settings menu through a menu icon,  
**So that** I can easily navigate to different application options.

**Acceptance Criteria:**
- A settings menu icon must be available in the application interface.
- Clicking the icon must open the settings menu.
- The menu must contain options such as Profile, Settings, Notifications, Privacy, About, and Logout.
- Each menu item must navigate to its relevant screen or perform its intended action.
- Users must be able to close the menu and return to the previous screen.

### User Story 8: Application Settings
**As a** user,  
**I want to** manage my application preferences,  
**So that** I can customize my experience while using the Smart System for Furniture Recommendation.

**Acceptance Criteria:**
- A dedicated settings screen must be available.
- Users must be able to view and update available application preferences.
- Relevant settings options must be clearly displayed.
- Updated preferences must be saved locally where applicable.
- Saved preferences must remain available after reopening the application.

### User Story 9: Notifications
**As a** user,  
**I want to** receive application notifications,  
**So that** I can stay informed about relevant updates and activities.

**Acceptance Criteria:**
- The application must provide notification configuration options.
- The application must request notification permissions where required.
- Users must be able to manage available notification preferences.
- The application must support triggering a test notification.
- A successfully triggered notification must be displayed as an alert.
- The application must handle notification permission and configuration errors appropriately.

---

## Conclusion

These nine user stories describe the main functionality of the Smart System for Furniture Recommendation, including user authentication, furniture browsing, product details, favorites, local data persistence, external API integration, settings, and notifications. They provide a foundation for application development and testing.
