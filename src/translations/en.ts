export const en = {
  // Navigation
  nav: {
    h1bData: "H1B Data",
    search: "Search",
    topHealthcareSponsors: "Top Healthcare H1B Sponsor",
    topHealthcareJobs: "Top Healthcare H1B Job",
    greenCard: "Green Card",
    topGreenCardSponsors: "Top Healthcare Green Card Sponsor", 
    topGreenCardJobs: "Top Healthcare Green Card Job",
    currentVisaBulletin: "Current Visa Bulletin",
    prevailingWages: "Prevailing Wages",
    forum: "Forum",
    more: "More",
    resources: "Resources",
    faq: "FAQ",
    contactUs: "Contact Us",
    account: "Account",
    signOut: "Sign Out",
    signIn: "Sign In"
  },
  
  // Forum
  forum: {
    title: "H1B Healthcare Forum",
    subtitle: "Connect with fellow healthcare professionals navigating the H1B journey. Share experiences, ask questions, and get support from the community.",
    totalPosts: "Total Posts",
    activeMembers: "Active Members", 
    totalViews: "Total Views",
    searchAndFilter: "Search and Filter Posts",
    createNewPost: "Create New Post",
    loginToPost: "Login to Post",
    createFirstPost: "Create First Post",
    searchPlaceholder: "Search posts...",
    filterByCategory: "Filter by category",
    allCategories: "All Categories",
    noPostsYet: "No posts yet",
    tryAdjusting: "Try adjusting your search or filter criteria",
    beFirstToPost: "Be the first to post in the community!",
    viewDiscussion: "View Discussion",
    replies: "replies",
    views: "views",
    author: "Author",
    
    // Create post dialog
    createPost: {
      title: "Create New Post",
      subtitle: "Share your thoughts, questions or experiences with the community",
      titleLabel: "Title *",
      titlePlaceholder: "Enter post title...",
      category: "Category",
      contentLabel: "Content *",
      contentPlaceholder: "Enter post content...",
      cancel: "Cancel",
      publish: "Publish Post",
      publishing: "Publishing..."
    },
    
    // Categories
    categories: {
      general: "General Discussion",
      h1bProcess: "H1B Process", 
      jobSearch: "Job Search",
      visaIssues: "Visa Issues",
      careerAdvice: "Career Advice",
      immigrationLaw: "Immigration Law",
      successStories: "Success Stories"
    },
    
    // Toast messages
    toast: {
      postCreated: "Post created successfully!",
      postCreatedDesc: "Your post has been added to the forum.",
      errorCreating: "Error creating post",
      errorCreatingDesc: "Please try again later.",
      pleaseLogin: "Please login first",
      pleaseLoginDesc: "You need to login to create a post",
      fillRequired: "Please fill required fields",
      fillRequiredDesc: "Title and content are required"
    }
  },
  
  // Auth
  auth: {
    welcome: "Welcome",
    signInSubtitle: "Sign in to your account to continue",
    signUpSubtitle: "Create a new account to get started",
    email: "Email",
    emailPlaceholder: "Enter your email",
    password: "Password", 
    passwordPlaceholder: "Enter your password",
    confirmPassword: "Confirm Password",
    confirmPasswordPlaceholder: "Confirm your password",
    username: "Username",
    usernamePlaceholder: "Choose a username",
    signIn: "Sign In",
    signUp: "Sign Up",
    signingIn: "Signing in...",
    signingUp: "Signing up...",
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: "Already have an account?",
    
    // Toast messages
    toast: {
      welcomeBack: "Welcome back!",
      signedInSuccess: "You have been signed in successfully.",
      welcomeToForum: "Welcome to H1B Healthcare Forum!",
      accountCreated: "Your account has been created successfully.",
      signInError: "Sign in failed",
      signUpError: "Sign up failed",
      tryAgain: "Please try again with valid credentials.",
      passwordsNotMatch: "Passwords do not match",
      checkPasswords: "Please make sure both password fields match.",
      fillAllFields: "Please fill in all fields",
      allFieldsRequired: "All fields are required to create an account."
    }
  },

  // Search and Filters
  search: {
    title: "US Healthcare H1B Search",
    subtitle: "Explore H1B case data and employer information in the healthcare industry",
    searchPlaceholder: "Search employer name or job category...",
    searchH1BData: "Search H1B Data",
    advancedSearch: "Advanced Search",
    newSearch: "New Search",
    filter: "Filter",
    searchResults: "Search Results",
    recordsFound: "records found",
    searching: "Searching...",
    loading: "Loading H1B data...",
    failedToLoad: "Failed to load data",
    retry: "Retry",

    // Unified search box
    searchLabel: "Search H1B cases",
    keywordPlaceholder: "e.g. Mayo Clinic, physical therapist, Houston",
    searchButton: "Search",
    searchIn: "Search in",
    scopes: {
      all: "All fields",
      employer: "Employer",
      jobTitle: "Job title",
      location: "Location"
    },
    scopeHelp: {
      all: "Searches employer names, job titles, occupations and work cities. Leave it empty to browse everything.",
      employer: "Searches employer names only.",
      jobTitle: "Searches job titles and occupations only.",
      location: "Searches work cities and state codes (e.g. Houston or TX) only."
    },
    advancedHint: "Use Advanced Search to narrow by quarter, year, state, employer type or salary.",
    activeFilterCount: "{count} active filters",
    resultsCount: "{count} records found",
    noResultsTitle: "No results found",
    noResultsHint: "Try a different keyword or remove some filters.",

    // Filter labels
    filters: {
      title: "Advanced Search Filters",
      jobTitle: "Job Title",
      jobTitlePlaceholder: "Enter job title",
      workState: "Work State",
      selectState: "Select state",
      allStates: "All States",
      year: "Year",
      selectYear: "Select year",
      allYears: "All Years",
      quarter: "Quarter",
      selectQuarter: "Select quarter",
      allQuarters: "All Quarters",
      location: "Location (City/State)",
      locationPlaceholder: "Enter city or state",
      minSalary: "Min Salary ($)",
      maxSalary: "Max Salary ($)",
      applyFilters: "Apply Filters",
      resetAll: "Reset All",
      refineTitle: "Refine your results",
      refineDescription: "These filters are combined with the keyword above. Pick any combination, then apply.",
      multiHint: "Select one or more",
      employerType: "Employer type",
      anyState: "Any state",
      anyEmployerType: "Any employer type",
      selectedCount: "{count} selected",
      clearSelection: "Clear selection",
      done: "Done",
      salaryRange: "Salary range",
      salaryError: "Min salary can't be higher than max salary.",
      employerTypes: {
        "Hospital/Medical Center": "Hospital/Medical Center",
        "University/Academic": "University/Academic",
        "Health System": "Health System",
        "Clinic": "Clinic",
        "For-Profit": "For-Profit",
        "Non-Profit": "Non-Profit",
        "Government": "Government",
        "Government/VA": "Government/VA",
        "Staffing/Consulting": "Staffing/Consulting",
        "Other": "Other"
      }
    },

    // Sort controls
    sort: {
      sortBy: "Sort by:",
      salary: "Salary",
      employerName: "Employer Name",
      year: "Year",
      createdDate: "Created Date",
      ascending: "Ascending",
      descending: "Descending",
      order: "Sort order"
    },

    // Active filter chips
    chips: {
      heading: "Active filters",
      clearAll: "Clear all",
      remove: "Remove filter: {label}",
      keyword: "Keyword",
      minSalary: "Min salary",
      maxSalary: "Max salary"
    },

    // Pagination
    pagination: {
      navLabel: "Results pages",
      showing: "Showing {start}–{end} of {total}",
      perPage: "Per page",
      previous: "Previous",
      next: "Next",
      goToPage: "Go to page {page}"
    },

    // Stats
    stats: {
      healthcareEmployers: "Healthcare Employers",
      h1bCases: "H1B Cases",
      statesCovered: "States Covered",
      occupations: "Occupations",
      popularHealthcareEmployers: "Popular Healthcare Employers"
    }
  },

  // Email Subscription  
  email: {
    title: "H1B and Immigration Updates Newsletter",
    subtitle: "Subscribe and get H1B, Green Card, USCIS, and fresh data updates delivered to your inbox.",
    placeholder: "Enter your email address",
    subscribe: "Subscribe",
    thankYou: "Thank You!",
    successMessage: "You've successfully subscribed to our H1B and Immigration Updates Newsletter.",
    privacy: "We respect your privacy. Unsubscribe at any time."
  },

  // Rankings
  rankings: {
    topSponsors: "Top H1B Sponsors in Healthcare 2025",
    topJobTitles: "Top H1B Job Titles in Healthcare 2025", 
    topCities: "Top H1B Cities in Healthcare 2025"
  },

  // Prevailing Wages
  prevailingWages: {
    title: "Prevailing Wages for Healthcare H1B",
    subtitle: "Find the official prevailing wage rates for healthcare positions across the United States. Essential information for H1B visa applications and salary negotiations.",
    officialTool: {
      title: "Official DOL Wage Search Tool",
      subtitle: "Access the Department of Labor's official prevailing wage database",
      description: "Use the official Foreign Labor Application Gateway (FLAG) to search for prevailing wages by job title, location, and experience level.",
      buttonText: "Access DOL Wage Search Tool",
      note: "Opens in a new tab - Official U.S. Department of Labor website"
    },
    wageLevels: {
      title: "Wage Levels Explained",
      level1: {
        level: "Level I",
        description: "Entry Level",
        range: "10th - 25th percentile"
      },
      level2: {
        level: "Level II",
        description: "Qualified",
        range: "25th - 50th percentile"
      },
      level3: {
        level: "Level III",
        description: "Experienced",
        range: "50th - 75th percentile"
      },
      level4: {
        level: "Level IV",
        description: "Fully Competent",
        range: "75th - 90th percentile"
      }
    },
    quickFacts: {
      title: "Quick Facts",
      facts: [
        "Prevailing wages are determined by the Department of Labor (DOL)",
        "Wages vary by geographic area, occupation, and skill level",
        "H1B petitions must meet or exceed the prevailing wage",
        "Healthcare occupations often have higher prevailing wages"
      ]
    },
    searchTips: {
      title: "Search Tips for Healthcare Professionals",
      showTips: "Show Tips",
      hideTips: "Hide Tips",
      commonCodes: "Common Healthcare SOC Codes:",
      codes: {
        nurses: "Registered Nurses",
        dentists: "Dentists", 
        veterinarians: "Veterinarians",
        respiratoryTherapists: "Respiratory Therapists",
        occupationalTherapists: "Occupational Therapists"
      },
      strategy: "Search Strategy:",
      tips: [
        "Use specific job titles from your offer letter",
        "Select the correct geographic area (MSA/County)",
        "Choose appropriate wage level based on experience",
        "Verify the survey source and date",
        "Consider both OES and alternative wage sources"
      ]
    },
    footerNote: {
      important: "Important:",
      text: "Prevailing wage determinations are legally binding for H1B applications. Always verify the latest data from the official DOL sources. This tool provides quick access to official government data but does not constitute legal advice."
    }
  },
  greenCard: {
    title: "Green Card Sponsors Search",
    searchPlaceholder: "Search green card sponsors, companies or positions...",
    filters: "Filters",
    advancedFilters: "Advanced Filters",
    noResults: "No results found",
    results: "Search Results",
    company: "Company",
    position: "Position", 
    location: "Location",
    priority: "Priority Date",
    category: "Application Category"
  },
  contact: {
    title: "Contact Us",
    subtitle: "Reach out via email, the form below, or Xiaohongshu. I'll respond as soon as possible.",
    metaDesc: "Contact Pengxiaowanli for questions about H-1B, green card, and healthcare immigration.",
    email: {
      title: "Email",
      copy: "Copy",
      copied: "Copied!",
      send: "Send Email",
    },
    xiaohongshu: {
      title: "Xiaohongshu",
      accountName: "鹏霄万里 康复留学",
      copyName: "Copy name",
      searchNote: "Search this account name on Xiaohongshu to find me",
      qrPlaceholder: "Place Xiaohongshu QR code here",
    },
    responseTime: {
      title: "Response time",
      content: "Typically replies within 24–48 hours (business days prioritized)",
    },
    form: {
      heading: "Send a message",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "Your email address",
      topic: "Topic",
      topicPlaceholder: "Select a topic",
      topics: {
        h1b: "H-1B",
        greenCard: "Visa Bulletin / Green Card Path",
        dpt: "DPT / Rehab Study Abroad",
        other: "Other",
      },
      message: "Your message",
      messagePlaceholder: "Describe your question...",
      consent: "I understand this is not legal advice. My submission is for communication purposes only.",
      submit: "Submit",
      submitting: "Submitting...",
      success: "Received! I'll get back to you via email as soon as possible.",
      errorRequired: "This field is required",
      errorEmail: "Please enter a valid email",
    },
    disclaimer: "Disclaimer: This page is for general communication and information sharing only and does not constitute legal advice. Consult a qualified immigration attorney before making decisions. We make reasonable efforts to protect your privacy and use submitted data only for contact purposes.",
  },
  common: {
    loading: "Loading...",
    error: "Error loading data",
    search: "Search",
    clear: "Clear"
  }
};