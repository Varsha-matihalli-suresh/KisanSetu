# src/constants.py  — shared constants (also mirrored in frontend/src/constants.ts)

# Supported languages
SUPPORTED_LANGUAGES = ["English", "हिंदी", "ಕನ್ನಡ", "தமிழ்", "తెలుగు", "मराठी"]

# Crop categories
CROP_CATEGORIES = ["Vegetables", "Fruits", "Grains", "Leafy"]

# Audit statuses
AUDIT_STATUS = ["Passed", "Warning", "Failed"]

# Mandi states covered
STATES = [
    "Maharashtra", "Karnataka", "Tamil Nadu", "Andhra Pradesh",
    "Telangana", "Punjab", "Uttar Pradesh", "Madhya Pradesh",
    "Rajasthan", "Gujarat", "Haryana", "Bihar", "West Bengal",
    "Odisha", "Assam", "Kerala", "Himachal Pradesh", "Uttarakhand"
]

# News categories
NEWS_CATEGORIES = [
    "Market", "Weather", "Policy", "Commodity",
    "Technology", "Export", "Pest Alert", "Finance"
]

# JWT config
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_MINUTES = 60 * 24 * 30   # 30 days (remember me)
JWT_EXPIRE_SHORT = 60 * 24           # 1 day (no remember me)

# OTP config
OTP_EXPIRE_SECONDS = 300   # 5 minutes
OTP_LENGTH = 6
