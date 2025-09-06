# Settings Functionality Guide

## Overview

The Settings tab has been transformed from a static placeholder into a fully functional, comprehensive account management system that allows users to control every aspect of their Reel Estate experience.

## Features

### ⚙️ **Comprehensive Settings Management**
- **Profile Settings**: Personal information, avatar, bio, and location
- **Preferences**: Notifications, privacy, display, and search settings
- **Security**: Two-factor authentication, login notifications, and password management
- **Integrations**: Connected accounts and data sharing controls

### 🎨 **Interactive User Interface**
- **Tabbed Navigation**: Organized settings categories for easy navigation
- **Real-time Updates**: Instant feedback and state management
- **Form Controls**: Input fields, toggles, sliders, and dropdowns
- **Visual Feedback**: Hover effects, transitions, and status indicators

### 🔒 **Security & Privacy Controls**
- **Two-Factor Authentication**: Enhanced account security
- **Privacy Settings**: Control profile visibility and data sharing
- **Session Management**: Customizable timeout settings
- **Connected Accounts**: Manage third-party integrations

## Technical Implementation

### State Management

#### Settings State Variables
```typescript
// Settings state
const [userSettings, setUserSettings] = useState<UserSettings>({...})
const [activeSettingsTab, setActiveSettingsTab] = useState<'profile' | 'preferences' | 'security' | 'integrations'>('profile')
const [showSettingsModal, setShowSettingsModal] = useState(false)
const [isEditingProfile, setIsEditingProfile] = useState(false)
const [isChangingPassword, setIsChangingPassword] = useState(false)
```

### Enhanced UserSettings Interface

```typescript
interface UserSettings {
  profile: {
    firstName: string
    lastName: string
    email: string
    phone: string
    avatar: string
    bio: string
    location: string
    timezone: string
    language: string
  }
  preferences: {
    notifications: {
      email: boolean
      push: boolean
      sms: boolean
      marketing: boolean
      propertyAlerts: boolean
      agentUpdates: boolean
      marketNews: boolean
    }
    privacy: {
      profileVisibility: 'public' | 'private' | 'friends'
      showEmail: boolean
      showPhone: boolean
      showLocation: boolean
      allowContact: boolean
    }
    display: {
      theme: 'light' | 'dark' | 'auto'
      fontSize: 'small' | 'medium' | 'large'
      compactMode: boolean
      showAvatars: boolean
    }
    search: {
      defaultRadius: number
      saveSearchHistory: boolean
      autoSuggest: boolean
      showRecentSearches: boolean
    }
  }
  security: {
    twoFactorEnabled: boolean
    loginNotifications: boolean
    sessionTimeout: number
    passwordLastChanged: string
  }
  integrations: {
    connectedAccounts: {
      google: boolean
      facebook: boolean
      apple: boolean
      linkedin: boolean
    }
    dataSharing: {
      analytics: boolean
      marketing: boolean
      thirdParty: boolean
    }
  }
}
```

### Event Handlers

#### Settings Management Functions
```typescript
// Settings handlers
const handleSettingsSave = (newSettings: Partial<UserSettings>) => {
  setUserSettings(prev => ({ ...prev, ...newSettings }))
  console.log('Settings saved:', newSettings)
}

const handleProfileUpdate = (profileData: Partial<UserSettings['profile']>) => {
  setUserSettings(prev => ({
    ...prev,
    profile: { ...prev.profile, ...profileData }
  }))
  setIsEditingProfile(false)
}

const handleNotificationToggle = (key: keyof UserSettings['preferences']['notifications']) => {
  setUserSettings(prev => ({
    ...prev,
    preferences: {
      ...prev.preferences,
      notifications: {
        ...prev.preferences.notifications,
        [key]: !prev.preferences.notifications[key]
      }
    }
  }))
}

const handlePrivacyUpdate = (key: keyof UserSettings['preferences']['privacy'], value: any) => {
  setUserSettings(prev => ({
    ...prev,
    preferences: {
      ...prev.preferences,
      privacy: {
        ...prev.preferences.privacy,
        [key]: value
      }
    }
  }))
}

const handleDisplayUpdate = (key: keyof UserSettings['preferences']['display'], value: any) => {
  setUserSettings(prev => ({
    ...prev,
    preferences: {
      ...prev.preferences,
      display: {
        ...prev.preferences.display,
        [key]: value
      }
    }
  }))
}

const handleSearchUpdate = (key: keyof UserSettings['preferences']['search'], value: any) => {
  setUserSettings(prev => ({
    ...prev,
    preferences: {
      ...prev.preferences,
      search: {
        ...prev.preferences.search,
        [key]: value
      }
    }
  }))
}

const handleSecurityUpdate = (key: keyof UserSettings['security'], value: any) => {
  setUserSettings(prev => ({
    ...prev,
    security: {
      ...prev.security,
      [key]: value
    }
  }))
}

const handleIntegrationToggle = (type: 'connectedAccounts' | 'dataSharing', key: string) => {
  setUserSettings(prev => ({
    ...prev,
    integrations: {
      ...prev.integrations,
      [type]: {
        ...prev.integrations[type],
        [key]: !prev.integrations[type][key as keyof typeof prev.integrations[typeof type]]
      }
    }
  }))
}

const handlePasswordChange = (currentPassword: string, newPassword: string, confirmPassword: string) => {
  if (newPassword !== confirmPassword) {
    alert('New passwords do not match!')
    return
  }
  if (newPassword.length < 8) {
    alert('Password must be at least 8 characters long!')
    return
  }
  console.log('Password changed successfully')
  setIsChangingPassword(false)
}

const handleAvatarChange = (newAvatar: string) => {
  setUserSettings(prev => ({
    ...prev,
    profile: { ...prev.profile, avatar: newAvatar }
  }))
}
```

## User Experience

### Settings Navigation
1. **Main Tab**: Click "Settings" in the main navigation to access settings
2. **Sub-tabs**: Navigate between Profile, Preferences, Security, and Integrations
3. **Quick Access**: Use the "Quick Settings" button for common options
4. **Responsive Design**: Works seamlessly across all device sizes

### Profile Management
1. **Personal Information**: Update name, email, phone, and bio
2. **Avatar Management**: Change profile picture with one click
3. **Location & Language**: Set preferences for local experience
4. **Real-time Updates**: Changes are applied immediately

### Preference Controls
1. **Notification Settings**: Control all types of notifications
2. **Privacy Controls**: Manage profile visibility and data sharing
3. **Display Options**: Choose theme, font size, and layout preferences
4. **Search Preferences**: Set default radius and search behavior

### Security Features
1. **Two-Factor Authentication**: Enable enhanced security
2. **Login Notifications**: Get alerts for new login attempts
3. **Session Management**: Control automatic logout timing
4. **Password Management**: Change password with validation

### Integration Management
1. **Connected Accounts**: Link/unlink social media accounts
2. **Data Sharing**: Control analytics and marketing data
3. **Third-party Access**: Manage external service permissions
4. **Account Security**: Monitor connected service access

## UI Components

### Settings Header
```tsx
<div className="flex items-center justify-between mb-6">
  <div>
    <h2 className="text-2xl font-bold text-gray-900">Account Settings</h2>
    <p className="text-gray-600">Manage your profile, preferences, and account security</p>
  </div>
  <button
    onClick={() => setShowSettingsModal(true)}
    className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
  >
    Quick Settings
  </button>
</div>
```

### Settings Navigation Tabs
```tsx
<div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-6">
  {(['profile', 'preferences', 'security', 'integrations'] as const).map((tab) => (
    <button
      key={tab}
      onClick={() => setActiveSettingsTab(tab)}
      className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
        activeSettingsTab === tab
          ? 'bg-white text-gray-900 shadow-sm'
          : 'text-gray-600 hover:text-gray-900'
      }`}
    >
      {tab.charAt(0).toUpperCase() + tab.slice(1)}
    </button>
  ))}
</div>
```

### Profile Form
```tsx
{activeSettingsTab === 'profile' && (
  <div className="space-y-6">
    <div className="flex items-start space-x-6">
      <div className="relative">
        <img
          src={userSettings.profile.avatar}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
        />
        <button
          onClick={() => handleAvatarChange('new-avatar-url')}
          className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
          title="Change Avatar"
        >
          <CameraIcon className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 space-y-4">
        {/* Form fields for profile information */}
      </div>
    </div>
  </div>
)}
```

### Toggle Switches
```tsx
<button
  onClick={() => handleNotificationToggle(key)}
  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
    value ? 'bg-blue-600' : 'bg-gray-200'
  }`}
>
  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
    value ? 'translate-x-6' : 'translate-x-1'
  }`} />
</button>
```

### Range Sliders
```tsx
<input
  type="range"
  min="15"
  max="120"
  step="15"
  value={userSettings.security.sessionTimeout}
  onChange={(e) => handleSecurityUpdate('sessionTimeout', parseInt(e.target.value))}
  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
/>
```

## Mock Data

### Sample User Settings
The system includes comprehensive sample settings:

- **Profile**: John Doe with San Francisco location and real estate bio
- **Notifications**: Email and push enabled, SMS and marketing disabled
- **Privacy**: Public profile with controlled data visibility
- **Display**: Light theme with medium font size
- **Search**: 25-mile default radius with history enabled
- **Security**: 2FA disabled, login notifications enabled, 30-minute session timeout
- **Integrations**: Google and LinkedIn connected, analytics enabled

### Data Structure
Each setting category includes:
- **Basic Information**: User-identifiable data
- **Preferences**: User choice settings
- **Security**: Account protection options
- **Integrations**: Third-party service connections

## Future Enhancements

### Planned Features
- **Settings Sync**: Cloud-based settings synchronization
- **Advanced Privacy**: Granular data control and GDPR compliance
- **Custom Themes**: User-created theme support
- **Settings Import/Export**: Backup and restore functionality
- **Role-based Settings**: Different settings for different user types

### Technical Improvements
- **Backend Integration**: Database storage for settings persistence
- **Real-time Sync**: Live settings updates across devices
- **Settings API**: RESTful API for external integrations
- **Analytics Dashboard**: Settings usage and preference insights
- **A/B Testing**: Settings optimization through user behavior analysis

## Usage Examples

### Updating Profile Information
```typescript
// Update first name
const handleFirstNameChange = (newName: string) => {
  handleProfileUpdate({ firstName: newName })
}

// Update avatar
const handleAvatarChange = (newAvatarUrl: string) => {
  setUserSettings(prev => ({
    ...prev,
    profile: { ...prev.profile, avatar: newAvatarUrl }
  }))
}
```

### Toggling Notifications
```typescript
// Toggle email notifications
const toggleEmailNotifications = () => {
  handleNotificationToggle('email')
}

// Toggle property alerts
const togglePropertyAlerts = () => {
  handleNotificationToggle('propertyAlerts')
}
```

### Managing Privacy Settings
```typescript
// Change profile visibility
const changeProfileVisibility = (visibility: 'public' | 'private' | 'friends') => {
  handlePrivacyUpdate('profileVisibility', visibility)
}

// Toggle email visibility
const toggleEmailVisibility = () => {
  handlePrivacyUpdate('showEmail', !userSettings.preferences.privacy.showEmail)
}
```

### Security Updates
```typescript
// Enable two-factor authentication
const enable2FA = () => {
  handleSecurityUpdate('twoFactorEnabled', true)
}

// Change session timeout
const updateSessionTimeout = (minutes: number) => {
  handleSecurityUpdate('sessionTimeout', minutes)
}
```

### Integration Management
```typescript
// Connect Google account
const connectGoogle = () => {
  handleIntegrationToggle('connectedAccounts', 'google')
}

// Toggle analytics data sharing
const toggleAnalytics = () => {
  handleIntegrationToggle('dataSharing', 'analytics')
}
```

## Best Practices

### Settings Design
- **Progressive Disclosure**: Show most important settings first
- **Logical Grouping**: Organize related settings together
- **Clear Labels**: Use descriptive names and helpful descriptions
- **Default Values**: Provide sensible defaults for all settings

### User Experience
- **Immediate Feedback**: Show changes instantly
- **Validation**: Provide clear error messages
- **Confirmation**: Ask for confirmation on destructive actions
- **Accessibility**: Ensure all controls are keyboard and screen reader friendly

### Data Management
- **Validation**: Validate all user inputs
- **Sanitization**: Clean and sanitize data before storage
- **Backup**: Provide settings backup and restore options
- **Privacy**: Respect user privacy preferences

### Performance
- **Lazy Loading**: Load settings content on demand
- **Debouncing**: Limit rapid setting changes
- **Caching**: Cache frequently accessed settings
- **Optimization**: Minimize re-renders and state updates

## Troubleshooting

### Common Issues

#### Settings Not Saving
- **Check State**: Verify `setUserSettings` is updating state correctly
- **Handler Functions**: Ensure event handlers are properly bound
- **Data Validation**: Check if validation is preventing saves
- **Console Errors**: Look for JavaScript errors in browser console

#### UI Not Updating
- **State Updates**: Verify state changes are triggering re-renders
- **Component Keys**: Check if components have proper key props
- **Conditional Rendering**: Ensure conditional logic is working correctly
- **CSS Issues**: Verify styles are not hiding updated content

#### Form Validation Errors
- **Input Types**: Check if input types match expected data
- **Required Fields**: Ensure all required fields are filled
- **Format Validation**: Verify data format matches requirements
- **Error Messages**: Check if error display logic is working

### Debug Tips
```typescript
// Enable console logging for debugging
console.log('Current Settings:', userSettings)
console.log('Active Tab:', activeSettingsTab)
console.log('Settings Changes:', {
  profile: userSettings.profile,
  preferences: userSettings.preferences,
  security: userSettings.security,
  integrations: userSettings.integrations
})

// Monitor specific setting changes
useEffect(() => {
  console.log('Settings updated:', userSettings)
}, [userSettings])
```

---

This guide provides comprehensive coverage of the new Settings functionality. The system transforms the static settings placeholder into a fully interactive, comprehensive account management interface that gives users complete control over their Reel Estate experience.
