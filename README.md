# 🤝 CharityHub - Support Causes You Care About

> **"Make a Difference Today, Build Tomorrow Together!"**

CharityHub is a modern, user-friendly charitable giving platform that empowers individuals and organizations to support causes they're passionate about. Whether you're looking to donate to meaningful initiatives or raise funds for your own charitable cause, CharityHub makes it simple and transparent.

## 🌟 Features

### For Donors

- 🔍 **Browse Causes** - Explore 50+ verified causes across multiple categories
- 🔎 **Advanced Search & Filters** - Find causes by category, funding status, or keywords
- 💳 **Secure Donations** - Simple, transparent donation process
- 📊 **Track Impact** - See real-time progress of how your donation is being used
- 📋 **Receipt Generation** - Download donation receipts instantly
- 💝 **Multiple Categories** - Water, Education, Healthcare, Environment, Hunger, Housing, and more

### For Fundraisers

- 🚀 **Create Campaigns** - Start your own fundraising campaign in minutes
- 📝 **4-Step Verification Process** - Simple form with document, identity, and email verification
- 💰 **Set Goals & Track Progress** - Monitor your fundraising goals and see live progress
- 🎯 **Choose Categories** - Select from predefined categories with custom emojis
- 💾 **Persistent Storage** - All campaigns are saved locally

### Platform Features

- ✅ **No Backend Required** - Fully client-side application using DOM and localStorage
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- 🌐 **Multiple Pages** - Linked navigation for seamless browsing
- ⚡ **Fast & Lightweight** - Pure JavaScript, HTML, and CSS
- 🔐 **Data Privacy** - All data stored locally in browser (no server required)

## 📦 What's Included

### Pages

- **[index.html](index.html)** - Landing page with trending causes preview
- **[causes.html](causes.html)** - Browse all causes with search & filters
- **[raise-funds.html](raise-funds.html)** - Create a new fundraising campaign
- **[donation.html](donation.html)** - Donation processing page (opens in new tab)
- **[about.html](about.html)** - About us, mission, values, and contact form

### Styling

- **[style/index.css](style/index.css)** - Landing page styles
- **[style/causes.css](style/causes.css)** - Causes page styles with search UI
- **[style/raise-funds.css](style/raise-funds.css)** - Fundraiser form styles
- **[style/donation.css](style/donation.css)** - Donation page styles
- **[style/about.css](style/about.css)** - About page styles

### JavaScript Logic

- **[js/app.js](js/app.js)** - Load and display causes on homepage
- **[js/causes.js](js/causes.js)** - Search, filter, and sort functionality
- **[js/raise-funds.js](js/raise-funds.js)** - Fundraiser form validation and submission
- **[js/donation.js](js/donation.js)** - Donation flow and receipt generation
- **[js/about.js](js/about.js)** - Contact form handling

### Data

- **[data/cause.json](data/cause.json)** - Sample causes with metadata

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or server setup required!

### Running the Application

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   cd AD_LAB\ project
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server for best experience:

     ```bash
     # Using Python 3
     python -m http.server 8000

     # Using Python 2
     python -m SimpleHTTPServer 8000

     # Using Node.js (http-server)
     npx http-server
     ```

3. **Navigate the site**
   - Home page with trending causes
   - Browse all causes with search
   - Create your own campaign
   - Make donations

## 📖 How to Use

### Browsing Causes

1. Click **"Browse Causes"** in navigation
2. Use the **search bar** to find causes by name or keywords
3. **Filter by category** using the category chips
4. **Sort** by Newest, Most Funded, Least Funded, or Closest to Goal
5. Click **"Donate Now"** to contribute

### Creating a Campaign

1. Click **"Raise Funds"** button
2. **Step 1**: Enter cause name, description, and select category
3. **Step 2**: Set fundraising goal and initial amount
4. **Step 3**: Verify (simulate document, identity, email verification)
5. **Step 4**: Review and submit
6. Your campaign is now live and appears on the Browse Causes page!

### Making a Donation

1. Find a cause you want to support
2. Click **"Donate Now"**
3. Choose donation amount (preset or custom)
4. Enter donor details
5. Select payment method
6. Confirm donation (simulated processing)
7. **Download receipt**
8. Your donation updates the cause's progress bar!

### Contacting Us

1. Go to **About Us** page
2. Scroll to **"Get In Touch"** section
3. Fill out the contact form
4. Your message will be saved (check browser console or localStorage)

## 💾 Data Storage

All data is stored locally in your browser using localStorage:

### Stored Data

- **customCauses** - User-created fundraising campaigns
- **donations** - Records of all donations made
- **selectedCause** - Temporary storage for cause details between pages
- **contactMessages** - Contact form submissions

### Viewing Stored Data

1. Open browser DevTools (F12)
2. Go to **Application** tab
3. Click **Local Storage**
4. View stored data in JSON format

## 🎯 Categories

The platform supports the following categories:

| Emoji | Category    | Description                      |
| ----- | ----------- | -------------------------------- |
| 🌍    | Water       | Clean water initiatives          |
| 📚    | Education   | Education and learning programs  |
| 🏥    | Healthcare  | Medical care and health services |
| 🌱    | Environment | Environmental conservation       |
| 🍲    | Hunger      | Food security and hunger relief  |
| 🏠    | Housing     | Shelter and housing initiatives  |
| 👨‍👩‍👧‍👦    | Community   | Community development            |
| 💚    | General     | General charitable causes        |

## 🎨 Design System

### Color Palette

- **Primary**: #667eea (Purple)
- **Secondary**: #764ba2 (Dark Purple)
- **Background**: #f8f9fa (Light Gray)
- **Text**: #333 (Dark Gray)
- **Accent**: #4caf50 (Green - for success)

### Typography

- **Font Family**: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif
- **Primary Size**: 1rem (16px)
- **Heading Sizes**: 1.2rem - 3rem

### Responsive Breakpoints

- **Desktop**: 1200px
- **Tablet**: 768px
- **Mobile**: 480px

## 📊 Sample Data

The platform comes with 6 sample causes:

1. **Clean Water Initiative** - 🌍 Goal: $50,000 | Raised: $32,000
2. **Education for All** - 📚 Goal: $100,000 | Raised: $78,500
3. **Healthcare Access** - 🏥 Goal: $75,000 | Raised: $45,200
4. **Environmental Conservation** - 🌱 Goal: $60,000 | Raised: $41,300
5. **Hunger Relief Program** - 🍲 Goal: $40,000 | Raised: $28,900
6. **Housing for Homeless** - 🏠 Goal: $80,000 | Raised: $55,600

**Total Impact**: $2.5M+ donated | 100K+ lives impacted | 15K+ active donors

## 🔧 Technical Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Storage**: Browser localStorage API
- **Architecture**: Client-side Single Page Application (SPA)
- **Data Format**: JSON
- **No Dependencies**: Pure vanilla implementation, no frameworks or libraries

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🌐 Project Structure

```
AD_LAB project/
├── index.html              # Landing page
├── causes.html             # Causes browsing page
├── raise-funds.html        # Fundraiser creation page
├── donation.html           # Donation page
├── about.html              # About us page
├── style/
│   ├── index.css           # Landing page styles
│   ├── causes.css          # Causes page styles
│   ├── raise-funds.css     # Fundraiser form styles
│   ├── donation.css        # Donation page styles
│   └── about.css           # About page styles
├── js/
│   ├── app.js              # Homepage logic
│   ├── causes.js           # Causes search/filter logic
│   ├── raise-funds.js      # Fundraiser form logic
│   ├── donation.js         # Donation logic
│   └── about.js            # Contact form logic
├── data/
│   └── cause.json          # Sample causes data
└── README.md               # This file
```

## 🎯 Key Functions

### Homepage (app.js)

- `loadAndDisplayCauses()` - Load causes from JSON and localStorage
- `displayCausePreview()` - Show top 3 causes on homepage
- `openDonationPage()` - Open donation page in new tab

### Causes Page (causes.js)

- `loadAllCauses()` - Fetch all causes
- `getUniqueCategories()` - Extract categories from data
- `setupCategoryChips()` - Create filter chips
- `applyFilters()` - Apply search, category, and sort filters
- `sortCauses()` - Sort by various criteria
- `displayCauses()` - Render cause cards

### Raise Funds (raise-funds.js)

- `setupCharacterCounters()` - Count input characters
- `setupEmojiSelector()` - Handle category emoji selection
- `validateStep()` - Validate form steps
- `submitForm()` - Save cause to localStorage
- `syncCauseToBackend()` - Attempt backend sync

### Donation (donation.js)

- `loadCauseData()` - Load cause from sessionStorage
- `setupAmountButtons()` - Handle preset amounts
- `processDonation()` - Simulate payment processing
- `downloadReceipt()` - Generate receipt file
- `saveDonationRecord()` - Save donation to localStorage

### About Page (about.js)

- `handleContactFormSubmission()` - Process contact form
- `saveContactMessage()` - Save to localStorage
- `showSuccessMessage()` - Display success animation

## 🔐 Security Notes

- **Data**: All data stored locally in browser (no server)
- **Privacy**: No data sent to external servers
- **Payments**: Simulated payment flow (not real transactions)
- **Validation**: Client-side form validation
- **No Cookies**: Plain localStorage usage

## 📝 Data Format

### Cause Object

```json
{
  "causeName": "Clean Water Initiative",
  "description": "Providing clean drinking water...",
  "organizationName": "Global Water Foundation",
  "category": "Water",
  "categoryEmoji": "🌍",
  "goalAmount": 50000,
  "raisedAmount": 32000,
  "contactEmail": "contact@example.com",
  "createdDate": "2025-01-15T10:00:00Z"
}
```

### Donation Object

```json
{
  "id": "DON-1234567890",
  "causeName": "Clean Water Initiative",
  "donorName": "John Doe",
  "donorEmail": "john@example.com",
  "amount": 100,
  "paymentMethod": "Credit Card",
  "timestamp": "2025-03-25T10:00:00Z",
  "transactionId": "TXN-1234567890"
}
```

### Contact Message Object

```json
{
  "id": "MSG-1234567890",
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "General Inquiry",
  "message": "Your message here...",
  "timestamp": "2025-03-25T10:00:00Z"
}
```

## 🎓 Learning Resources

This project demonstrates:

- ✅ DOM manipulation and event handling
- ✅ localStorage API usage
- ✅ Responsive CSS Grid and Flexbox
- ✅ Form validation (client-side)
- ✅ Modal dialogs and multi-step forms
- ✅ Array filtering and sorting
- ✅ JSON data handling
- ✅ Cross-page communication using sessionStorage

## 🚀 Future Enhancements

Potential features to add:

- User authentication and accounts
- Real payment processing integration
- Backend API for persistent storage
- Email notifications
- User dashboard with donation history
- Social sharing features
- Advanced analytics
- Multi-language support
- Admin dashboard

## 🤝 Contributing

Feel free to fork, modify, and improve this project! Some great ways to contribute:

- Add new categories
- Improve UI/UX design
- Add more sample causes
- Optimize performance
- Add unit tests
- Create backend integration

## 📄 License

This project is open source and available under the MIT License.

## 📧 Contact & Support

**Email**: [support@charityhub.com](mailto:support@charityhub.com)

**Phone**: +1 (234) 567-890

**Address**: 123 Charity Lane, Compassion City, CC 12345

**Business Hours**: Monday - Friday, 9:00 AM - 6:00 PM

## 🌍 Our Mission

At CharityHub, we believe that **small acts of kindness create big waves of change**. Our mission is to democratize philanthropy by creating a platform where anyone can support causes they care about, raise funds for meaningful initiatives, and make a real difference in the world.

---

**Made with ❤️ by CharityHub Team**

_Last Updated: March 25, 2026_
