import { User, Post, Story, Notification, Message } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Maya Johnson',
    username: 'maya_and_leo',
    email: 'maya@reallovers.app',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&auto=format&fit=crop&q=80',
    bio: 'Wife to Leo Vance 💍 | 4 years of laughter, golden hour walks & endless coffee dates ☕✨ Traveling the world together.',
    relationshipStatus: 'Married',
    partnerId: 'user-leo',
    partnerName: 'Leo Vance',
    anniversaryDate: '2022-06-18',
    location: 'San Francisco, CA',
    followers: ['user-2', 'user-3', 'user-4', 'user-5', 'user-6', 'user-7'],
    following: ['user-2', 'user-3', 'user-4', 'user-5'],
    isVerified: true,
    loveStreakDays: 1460,
    joinedDate: 'January 2023',
    website: 'https://mayaandleo.travel',
    interests: ['Couple Travel', 'Golden Hour', 'Home Cooking', 'Sunset Chasing']
  },
  {
    id: 'user-2',
    name: 'Sofia Alvarez',
    username: 'sofia_alvarez',
    email: 'sofia@reallovers.app',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200&auto=format&fit=crop&q=80',
    bio: 'Said YES to my best friend @liam_carter 💍✨ Wedding planning in Tuscany 2027 🌿 Architect & olive oil collector.',
    relationshipStatus: 'Engaged',
    partnerId: 'user-3',
    partnerName: 'Liam Carter',
    anniversaryDate: '2023-09-12',
    location: 'Austin, TX',
    followers: ['user-1', 'user-3', 'user-4', 'user-6'],
    following: ['user-1', 'user-3', 'user-5', 'user-7'],
    isVerified: true,
    loveStreakDays: 890,
    joinedDate: 'March 2023',
    interests: ['Wedding Planning', 'Interior Design', 'Italian Wine', 'Coastal Walks']
  },
  {
    id: 'user-3',
    name: 'Liam Carter',
    username: 'liam_carter',
    email: 'liam@reallovers.app',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&auto=format&fit=crop&q=80',
    bio: 'Engaged to the incredible @sofia_alvarez 🥂💍 Landscape designer, acoustic guitar player & espresso enthusiast.',
    relationshipStatus: 'Engaged',
    partnerId: 'user-2',
    partnerName: 'Sofia Alvarez',
    anniversaryDate: '2023-09-12',
    location: 'Austin, TX',
    followers: ['user-1', 'user-2', 'user-4', 'user-5'],
    following: ['user-1', 'user-2', 'user-6'],
    isVerified: true,
    loveStreakDays: 890,
    joinedDate: 'April 2023',
    interests: ['Acoustic Music', 'Hiking', 'Coffee Roasting', 'Photography']
  },
  {
    id: 'user-4',
    name: 'Ethan Brooks',
    username: 'ethan_brooks',
    email: 'ethan@reallovers.app',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&auto=format&fit=crop&q=80',
    bio: 'In love with @chloe_b ❤️ 2 years strong. Sourdough baker, weekend camper & dog dad to Mochi 🐾',
    relationshipStatus: 'In a Relationship',
    partnerId: 'user-5',
    partnerName: 'Chloe Bennett',
    anniversaryDate: '2024-02-14',
    location: 'Seattle, WA',
    followers: ['user-1', 'user-5', 'user-6'],
    following: ['user-1', 'user-2', 'user-5', 'user-7'],
    loveStreakDays: 520,
    joinedDate: 'May 2023',
    interests: ['Camping', 'Sourdough', 'Dog Lover', 'Board Games']
  },
  {
    id: 'user-5',
    name: 'Chloe Bennett',
    username: 'chloe_b',
    email: 'chloe@reallovers.app',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&auto=format&fit=crop&q=80',
    bio: 'Making memories with @ethan_brooks 📸 35mm film photographer. Searching for the softest light and cozy spots.',
    relationshipStatus: 'In a Relationship',
    partnerId: 'user-4',
    partnerName: 'Ethan Brooks',
    anniversaryDate: '2024-02-14',
    location: 'Seattle, WA',
    followers: ['user-1', 'user-2', 'user-4', 'user-7'],
    following: ['user-1', 'user-4', 'user-6'],
    loveStreakDays: 520,
    joinedDate: 'June 2023',
    interests: ['Film Photography', 'Vintage Thrift', 'Poetry', 'Matcha']
  },
  {
    id: 'user-6',
    name: 'Lucas Wright',
    username: 'lucas_w',
    email: 'lucas@reallovers.app',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    bio: 'Single & believing in old-fashioned romance 🌿 Stargazer, indie acoustic singer, marathon runner. Looking for meaningful connection.',
    relationshipStatus: 'Searching for Love',
    location: 'Denver, CO',
    followers: ['user-1', 'user-3', 'user-7'],
    following: ['user-1', 'user-2', 'user-4', 'user-7'],
    joinedDate: 'August 2023',
    lookingFor: 'Looking for a thoughtful soul who loves weekend getaways and deep late-night talks.',
    interests: ['Indie Music', 'Trail Running', 'Astronomy', 'Vinyl Records']
  },
  {
    id: 'user-7',
    name: 'Elena Rostova',
    username: 'elena_r',
    email: 'elena@reallovers.app',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&auto=format&fit=crop&q=80',
    bio: 'Art gallery curator & poet 📖 Single, romantic at heart. Let’s visit museums, share warm croissants and talk about dreams.',
    relationshipStatus: 'Single',
    location: 'New York, NY',
    followers: ['user-1', 'user-2', 'user-5', 'user-6'],
    following: ['user-1', 'user-2', 'user-6'],
    joinedDate: 'September 2023',
    lookingFor: 'A kind-hearted creative partner who appreciates art, honesty, and simple romantic gestures.',
    interests: ['Modern Art', 'French Cinema', 'Poetry', 'Jazz Cafes']
  }
];

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story-1',
    userId: 'user-1',
    userName: 'Maya Johnson',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    userStatus: 'Married',
    mediaUrl: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80',
    caption: 'Sunset picnic celebrating 4 wonderful years together ❤️🌅',
    createdAt: '2 hours ago',
    seenBy: []
  },
  {
    id: 'story-2',
    userId: 'user-2',
    userName: 'Sofia Alvarez',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
    userStatus: 'Engaged',
    mediaUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&auto=format&fit=crop&q=80',
    caption: 'Wedding venue tasting in Italy! Feeling so blessed 💍✨',
    createdAt: '4 hours ago',
    seenBy: []
  },
  {
    id: 'story-3',
    userId: 'user-4',
    userName: 'Ethan Brooks',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
    userStatus: 'In a Relationship',
    mediaUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    caption: 'Surprise dinner date night for my favorite girl @chloe_b 🕯️🍝',
    createdAt: '5 hours ago',
    seenBy: []
  },
  {
    id: 'story-4',
    userId: 'user-6',
    userName: 'Lucas Wright',
    userAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80',
    userStatus: 'Searching for Love',
    mediaUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80',
    caption: 'Wrote a new acoustic love song on the porch tonight 🎸🎶',
    createdAt: '7 hours ago',
    seenBy: []
  },
  {
    id: 'story-5',
    userId: 'user-7',
    userName: 'Elena Rostova',
    userAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80',
    userStatus: 'Single',
    mediaUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=80',
    caption: 'Sunday afternoon reading love letters in the park 🌸📖',
    createdAt: '9 hours ago',
    seenBy: []
  }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    userId: 'user-1',
    userName: 'Maya Johnson',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    userUsername: 'maya_and_leo',
    userStatus: 'Married',
    content: '4 years of marriage today! 🥂✨ From our spontaneous college roadtrips to building our dream home together, I would choose you over and over in every lifetime. Happy Anniversary my love @Leo Vance!',
    mediaUrls: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1000&auto=format&fit=crop&q=80'
    ],
    taggedPartnerName: 'Leo Vance',
    relationshipMilestone: '4th Anniversary 🎉🥂',
    location: 'Big Sur, California',
    feelings: 'Deeply in Love 🥰',
    likes: ['user-2', 'user-3', 'user-4', 'user-5', 'user-6', 'user-7'],
    comments: [
      {
        id: 'c-1',
        userId: 'user-2',
        userName: 'Sofia Alvarez',
        userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
        userUsername: 'sofia_alvarez',
        text: 'Happy anniversary you two cuties!! Such an inspiration for us ❤️💍',
        createdAt: '1 hour ago',
        likes: ['user-1', 'user-3']
      },
      {
        id: 'c-2',
        userId: 'user-5',
        userName: 'Chloe Bennett',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80',
        userUsername: 'chloe_b',
        text: 'The most gorgeous photos! True couple goals ✨💖',
        createdAt: '45 mins ago',
        likes: ['user-1']
      }
    ],
    sharesCount: 14,
    savedBy: ['user-2', 'user-7'],
    createdAt: '3 hours ago',
    tags: ['Anniversary', 'CoupleGoals', 'LoveStory', 'Forever']
  },
  {
    id: 'post-2',
    userId: 'user-2',
    userName: 'Sofia Alvarez',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
    userUsername: 'sofia_alvarez',
    userStatus: 'Engaged',
    content: 'Still pinching myself! 💍 Under the starry sky on Lake Como, Liam asked me to be his forever, and my heart has never beat so fast. Here is to a lifetime of adventures together! 🥂❤️',
    mediaUrls: [
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1000&auto=format&fit=crop&q=80'
    ],
    taggedPartnerName: 'Liam Carter',
    relationshipMilestone: 'Said YES! 💍✨',
    location: 'Lake Como, Italy',
    feelings: 'Ecstatic & Blessed 💖',
    likes: ['user-1', 'user-3', 'user-4', 'user-5', 'user-7'],
    comments: [
      {
        id: 'c-3',
        userId: 'user-3',
        userName: 'Liam Carter',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
        userUsername: 'liam_carter',
        text: 'Easiest and best question I will ever ask. I love you endlessly my future wife ❤️👰',
        createdAt: '2 hours ago',
        likes: ['user-2', 'user-1', 'user-5']
      },
      {
        id: 'c-4',
        userId: 'user-7',
        userName: 'Elena Rostova',
        userAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80',
        userUsername: 'elena_r',
        text: 'Literal fairytale moment! Sending you both all my warmest blessings ✨🌹',
        createdAt: '1 hour ago',
        likes: ['user-2']
      }
    ],
    sharesCount: 22,
    savedBy: ['user-1', 'user-5'],
    createdAt: '5 hours ago',
    tags: ['Engagement', 'Proposal', 'SaidYes', 'Fairytale']
  },
  {
    id: 'post-3',
    userId: 'user-5',
    userName: 'Chloe Bennett',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80',
    userUsername: 'chloe_b',
    userStatus: 'In a Relationship',
    content: 'Sunday morning rituals: fresh brewed coffee, messy hair, cozy vinyls playing, and sharing sourdough pancakes made by @ethan_brooks 🥞☕ It is the small ordinary moments that make love feel extraordinary.',
    mediaUrls: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop&q=80'
    ],
    taggedPartnerName: 'Ethan Brooks',
    relationshipMilestone: 'Cozy Date Morning ☕🥞',
    location: 'Seattle, Washington',
    feelings: 'Peaceful & Grateful 🌿',
    likes: ['user-1', 'user-4', 'user-6'],
    comments: [
      {
        id: 'c-5',
        userId: 'user-4',
        userName: 'Ethan Brooks',
        userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
        userUsername: 'ethan_brooks',
        text: 'Making you breakfast is my absolute favorite part of the week ❤️',
        createdAt: '4 hours ago',
        likes: ['user-5']
      }
    ],
    sharesCount: 7,
    savedBy: ['user-4'],
    createdAt: '7 hours ago',
    tags: ['DateMorning', 'CozyLove', 'SimpleMoments', 'CoffeeAndLove']
  },
  {
    id: 'post-4',
    userId: 'user-6',
    userName: 'Lucas Wright',
    userAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80',
    userUsername: 'lucas_w',
    userStatus: 'Searching for Love',
    content: 'Caught the golden hour above the clouds in the Rockies today 🏔️✨ Looking for someone who also appreciates early sunrise hikes, warm thermoses of spiced tea, and singing along to 90s indie rock in the car. Single, hopeful, and keeping an open heart.',
    mediaUrls: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000&auto=format&fit=crop&q=80'
    ],
    location: 'Rocky Mountain National Park, CO',
    feelings: 'Hopeful & Open Hearted 🌅',
    likes: ['user-1', 'user-7'],
    comments: [
      {
        id: 'c-6',
        userId: 'user-7',
        userName: 'Elena Rostova',
        userAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80',
        userUsername: 'elena_r',
        text: 'Breathtaking view! The best love always arrives when we live authentically 🌸🏔️',
        createdAt: '6 hours ago',
        likes: ['user-6']
      }
    ],
    sharesCount: 3,
    savedBy: [],
    createdAt: '9 hours ago',
    tags: ['SingleLife', 'SearchingForLove', 'SunriseHike', 'AuthenticLove']
  },
  {
    id: 'post-5',
    userId: 'user-7',
    userName: 'Elena Rostova',
    userAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80',
    userUsername: 'elena_r',
    userStatus: 'Single',
    content: '"To love and be loved is to feel the sun from both sides." 📜✨ Spent the evening wandering through the antique book fair in Soho. Romanticizing life is not just about having a partner; it is about filling every single day with wonder, softness, and art.',
    mediaUrls: [
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1000&auto=format&fit=crop&q=80'
    ],
    location: 'SoHo, New York',
    feelings: 'Romantic & Reflective 📖',
    likes: ['user-1', 'user-2', 'user-6'],
    comments: [
      {
        id: 'c-7',
        userId: 'user-1',
        userName: 'Maya Johnson',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
        userUsername: 'maya_and_leo',
        text: 'So beautifully written Elena! Self-love and appreciating beauty makes the world so magical ✨💫',
        createdAt: '8 hours ago',
        likes: ['user-7']
      }
    ],
    sharesCount: 9,
    savedBy: ['user-6'],
    createdAt: '11 hours ago',
    tags: ['Poetry', 'SelfLove', 'ModernRomance', 'NewYork']
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    recipientId: 'user-1',
    actorId: 'user-2',
    actorName: 'Sofia Alvarez',
    actorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
    actorUsername: 'sofia_alvarez',
    type: 'comment',
    postId: 'post-1',
    message: 'commented on your anniversary post: "Happy anniversary you two cuties!!"',
    createdAt: '1 hour ago',
    read: false
  },
  {
    id: 'notif-2',
    recipientId: 'user-1',
    actorId: 'user-3',
    actorName: 'Liam Carter',
    actorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
    actorUsername: 'liam_carter',
    type: 'like',
    postId: 'post-1',
    message: 'loved your post: "4 years of marriage today! 🥂✨"',
    createdAt: '2 hours ago',
    read: false
  },
  {
    id: 'notif-3',
    recipientId: 'user-1',
    actorId: 'user-6',
    actorName: 'Lucas Wright',
    actorAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80',
    actorUsername: 'lucas_w',
    type: 'follow',
    message: 'started following you on RealLovers.',
    createdAt: '1 day ago',
    read: true
  },
  {
    id: 'notif-4',
    recipientId: 'user-1',
    actorId: 'user-2',
    actorName: 'Sofia Alvarez',
    actorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
    actorUsername: 'sofia_alvarez',
    type: 'milestone',
    message: 'celebrated a new milestone: "Said YES! 💍✨"',
    createdAt: '5 hours ago',
    read: true
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'm-1',
    senderId: 'user-2',
    receiverId: 'user-1',
    text: 'Hey Maya! Are you and Leo free for double-date dinner next Friday? Liam and I want to celebrate our engagement with you guys! 🥂✨',
    createdAt: 'Yesterday, 6:30 PM',
    read: true
  },
  {
    id: 'm-2',
    senderId: 'user-1',
    receiverId: 'user-2',
    text: 'Omg yes Sofia!! We would absolutely LOVE that! Count us in. How is wedding planning feeling so far? ❤️',
    createdAt: 'Yesterday, 6:45 PM',
    read: true
  },
  {
    id: 'm-3',
    senderId: 'user-2',
    receiverId: 'user-1',
    text: 'A bit overwhelming but mostly pure excitement! Sending you big hugs 🌹',
    loveNoteType: 'rose',
    createdAt: 'Today, 10:15 AM',
    read: false
  },
  {
    id: 'm-4',
    senderId: 'user-6',
    receiverId: 'user-7',
    text: 'Hi Elena! I read your post about the Soho book fair — that Rilke quote is one of my absolute favorites too 📖',
    createdAt: 'Today, 2:10 PM',
    read: false
  }
];

export const PRESET_LOVE_STICKERS = [
  { type: 'heart', label: 'Send Heart', icon: '❤️', text: 'Thinking of you with all my love ❤️' },
  { type: 'rose', label: 'Send Rose', icon: '🌹', text: 'A single red rose for a special person 🌹' },
  { type: 'card', label: 'Love Note', icon: '💌', text: 'You make everyday brighter & warmer 💌' },
  { type: 'date_invite', label: 'Date Invite', icon: '🥂', text: 'Let’s go on a special date this weekend! 🥂✨' },
];

export const PRESET_PHOTO_OPTIONS = [
  {
    url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1000&auto=format&fit=crop&q=80',
    title: 'Golden Sunset Hug'
  },
  {
    url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1000&auto=format&fit=crop&q=80',
    title: 'Engagement Ring'
  },
  {
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&auto=format&fit=crop&q=80',
    title: 'Wedding Flowers & Hand in Hand'
  },
  {
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop&q=80',
    title: 'Candlelight Dinner Date'
  },
  {
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1000&auto=format&fit=crop&q=80',
    title: 'Beach Stroll at Dusk'
  },
  {
    url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1000&auto=format&fit=crop&q=80',
    title: 'Sweet Forehead Kiss'
  }
];
