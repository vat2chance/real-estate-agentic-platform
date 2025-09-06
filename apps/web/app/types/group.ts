export interface Group {
  id: string
  name: string
  description: string
  category: 'buyers' | 'sellers' | 'investors' | 'agents' | 'general'
  location: string
  memberCount: number
  maxMembers: number
  isPrivate: boolean
  isJoined: boolean
  isOwner: boolean
  owner: {
    name: string
    avatar: string
    verified: boolean
  }
  tags: string[]
  createdAt: string
  lastActivity: string
  featured: boolean
}

export interface CreateGroupData {
  name: string
  description: string
  category: string
  location: string
  maxMembers: number
  isPrivate: boolean
  tags: string[]
}

export interface GroupMember {
  id: string
  name: string
  avatar: string
  role: 'owner' | 'admin' | 'member'
  joinedAt: string
  verified: boolean
}

export interface GroupPost {
  id: string
  author: {
    name: string
    avatar: string
    verified: boolean
  }
  content: string
  images?: string[]
  createdAt: string
  likes: number
  comments: number
  isLiked: boolean
}

export interface GroupEvent {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  organizer: {
    name: string
    avatar: string
  }
  attendees: number
  maxAttendees: number
  isAttending: boolean
}
