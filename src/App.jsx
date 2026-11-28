import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home,
  BookOpen,
  Calendar,
  BarChart3,
  Award,
  User,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Edit3,
  Flame,
  Clock,
  Target,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Trophy,
  Star,
  Globe,
  ShieldCheck,
  AlertCircle,
  X,
  Check,
  Atom,
  FlaskConical,
  Calculator,
  Dna,
  BookText,
  Layers,
  GraduationCap,
  Zap,
  RefreshCw,
  Wallet,
  Landmark,
  Smartphone,
  ArrowUpRight,
  History,
  Lock,
  Gift,
  Crown,
  AlertTriangle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';

// ============================================================================
// 1. TRANSLATIONS (English, Hindi, Kannada)
// ============================================================================
const TRANSLATIONS = {
  en: {
    appName: 'STUDY AND EARN',
    tagline: 'Study Smart. Track Progress. Earn Rewards.',
    welcomeMsg: 'Welcome back! Ready to achieve your study goals?',
    nav: {
      home: 'Home',
      study: 'Study',
      planner: 'Planner',
      progress: 'My Progress',
      rewards: 'Rewards',
      profile: 'Profile',
    },
    onboarding: {
      title: 'Welcome to STUDY AND EARN',
      subtitle: 'Set up your personal study space in 30 seconds.',
      nameLabel: 'Your Name or Nickname',
      namePlaceholder: 'e.g., Aarav, Diya, Kiran',
      classLabel: 'Select Your Class',
      examLabel: 'Primary Goal',
      subjectsLabel: 'Choose Your Subjects',
      goalLabel: 'Daily Study Goal (Sessions / Day)',
      langLabel: 'Preferred Language',
      startBtn: 'Start Studying Now',
      demoBtn: 'Try Demo Profile',
      nameError: 'Please enter your name or nickname.',
      subjectError: 'Please select at least one subject.',
    },
    home: {
      classLabel: 'Class',
      todayTarget: "Today's Study Target",
      completedSessions: 'Completed Today',
      dailyProgress: 'Daily Progress',
      startStudying: 'Start Studying',
      myProgress: 'My Progress',
      rewards: 'Rewards',
      yourSubjects: 'Your Subjects',
      todaysTasks: "Today's Planned Tasks",
      noTasksToday: 'No tasks scheduled for today yet.',
      addTaskCta: 'Add a Task in Planner',
      sessionsLabel: 'sessions',
      chaptersLabel: 'chapters',
      streakLabel: 'Day Streak',
      pointsLabel: 'Points',
    },
    study: {
      title: 'Study Session',
      selectSubject: 'Subject',
      selectChapter: 'Chapter',
      addChapterBtn: 'Split New Chapter',
      todayTarget: "Today's Target",
      timerTitle: 'Focus Timer',
      start: 'Start',
      pause: 'Pause',
      resume: 'Resume',
      reset: 'Reset',
      markComplete: 'Mark as Completed',
      completed: 'Completed',
      nextSession: 'Next Session',
      sessionList: 'Chapter Study Sessions',
      addSessionPlaceholder: 'Add a small study topic...',
      addSessionBtn: 'Add',
      chapterProgress: 'Chapter Progress',
      min: 'min',
      sessionPointsNote: '+25 pts per session • +50 pts chapter bonus',
      noSessions: 'No study sessions in this chapter yet. Add one below!',
      modalTitle: 'Create & Split a Chapter',
      chapterNameLabel: 'Chapter Name',
      chapterNamePlaceholder: 'e.g., Laws of Motion',
      sessionsInputLabel: 'Small Study Sessions (one per line)',
      sessionsInputPlaceholder: '1. Introduction\n2. Key Formulas\n3. Solved Examples\n4. Practice Questions',
      createChapterBtn: 'Save Chapter',
    },
    planner: {
      title: 'Study Planner',
      subtitle: 'Plan daily targets, organize subjects, and stay on track.',
      addTaskTitle: 'Add Study Task',
      editTaskTitle: 'Edit Study Task',
      taskNameLabel: 'Task Description',
      taskNamePlaceholder: 'e.g., Solve 15 NCERT physics numericals',
      subjectLabel: 'Subject',
      chapterLabel: 'Chapter / Topic (Optional)',
      chapterPlaceholder: 'e.g., Motion in a Straight Line',
      targetMinLabel: 'Target Time (mins)',
      dateLabel: 'Target Date',
      saveTask: 'Add Task',
      updateTask: 'Update Task',
      cancel: 'Cancel',
      filterAll: 'All',
      filterToday: 'Today',
      filterUpcoming: 'Upcoming',
      filterCompleted: 'Completed',
      emptyTitle: 'No study tasks here yet',
      emptyDesc: 'Create your first small study task above to build momentum.',
      addSubjectBtn: 'Add Custom Subject',
      newSubjectPlaceholder: 'e.g., Computer Science',
      dueLabel: 'Due',
    },
    progress: {
      title: 'My Progress',
      subtitle: 'Track your consistency, study hours, and subject mastery.',
      totalSessions: 'Total Sessions',
      totalChapters: 'Chapters Completed',
      totalTime: 'Total Study Time',
      studyStreak: 'Study Streak',
      dailyProgress: 'Daily Study Progress',
      weeklyProgress: 'Weekly Study Activity (Last 7 Days)',
      subjectProgress: 'Subject-wise Progress',
      tasksSummary: 'Tasks Overview',
      completedTasks: 'Completed',
      pendingTasks: 'Pending',
      days: 'days',
      mins: 'mins',
      hrs: 'hrs',
      noTasksYet: 'No planner tasks added yet.',
    },
    rewards: {
      title: 'Rewards & Achievements',
      subtitle: 'Earn virtual points and unlock badges through real study effort.',
      totalPoints: 'Total Points Earned',
      completedChapters: 'Completed Chapters',
      dailyGoalStatus: 'Daily Progress',
      badgesTitle: 'Achievement Badges',
      milestonesTitle: 'Virtual Study Ranks',
      unlocked: 'Unlocked',
      locked: 'Locked',
      currentRank: 'Current Rank',
      nextRank: 'Next Rank',
      virtualNote:
        'All points, badges, and ranks are virtual motivation rewards earned only by completing study sessions and goals—no real money or paid vouchers.',
    },
    profile: {
      title: 'Student Profile & Settings',
      subtitle: 'Customize your class, subjects, language, and daily goal.',
      saveChanges: 'Save Preferences',
      savedToast: 'Profile preferences saved!',
      dataTitle: 'Storage & Account Data',
      dataNote:
        'Demo Mode: Your progress, tasks, points, and preferences are saved locally in your browser using Local Storage. Clearing browser data or switching devices will reset this data.',
      resetBtn: 'Reset All Progress',
      resetConfirmTitle: 'Reset all study progress?',
      resetConfirmDesc:
        'This will clear your profile, completed sessions, planner tasks, points, and badges on this browser.',
      confirmReset: 'Yes, Reset Everything',
      cancel: 'Cancel',
    },
  },
  hi: {
    appName: 'STUDY AND EARN',
    tagline: 'स्मार्ट पढ़ाई करें। प्रगति देखें। रिवॉर्ड जीतें।',
    welcomeMsg: 'वापसी पर स्वागत है! क्या आप आज के पढ़ाई के लक्ष्य पूरे करने के लिए तैयार हैं?',
    nav: {
      home: 'होम',
      study: 'पढ़ाई',
      planner: 'प्लानर',
      progress: 'मेरी प्रगति',
      rewards: 'रिवॉर्ड्स',
      profile: 'प्रोफ़ाइल',
    },
    onboarding: {
      title: 'STUDY AND EARN में आपका स्वागत है',
      subtitle: '30 सेकंड में अपना व्यक्तिगत स्टडी स्पेस सेट करें।',
      nameLabel: 'आपका नाम या निकनेम',
      namePlaceholder: 'जैसे: आरव, दिया, किरण',
      classLabel: 'अपनी कक्षा चुनें',
      examLabel: 'मुख्य लक्ष्य',
      subjectsLabel: 'अपने विषय चुनें',
      goalLabel: 'दैनिक पढ़ाई लक्ष्य (सेशन / दिन)',
      langLabel: 'पसंदीदा भाषा',
      startBtn: 'पढ़ाई शुरू करें',
      demoBtn: 'डेमो प्रोफ़ाइल आज़माएं',
      nameError: 'कृपया अपना नाम दर्ज करें।',
      subjectError: 'कृपया कम से कम एक विषय चुनें।',
    },
    home: {
      classLabel: 'कक्षा',
      todayTarget: 'आज का पढ़ाई लक्ष्य',
      completedSessions: 'आज पूरे हुए सेशन',
      dailyProgress: 'दैनिक प्रगति',
      startStudying: 'पढ़ाई शुरू करें',
      myProgress: 'मेरी प्रगति',
      rewards: 'रिवॉर्ड्स',
      yourSubjects: 'आपके विषय',
      todaysTasks: 'आज के निर्धारित कार्य',
      noTasksToday: 'आज के लिए अभी कोई कार्य नहीं जोड़ा गया है।',
      addTaskCta: 'प्लानर में कार्य जोड़ें',
      sessionsLabel: 'सेशन',
      chaptersLabel: 'अध्याय',
      streakLabel: 'दिन की स्ट्रीक',
      pointsLabel: 'अंक',
    },
    study: {
      title: 'स्टडी सेशन',
      selectSubject: 'विषय',
      selectChapter: 'अध्याय',
      addChapterBtn: 'नया अध्याय बाँटें',
      todayTarget: 'आज का लक्ष्य',
      timerTitle: 'फ़ोकस टाइमर',
      start: 'शुरू करें',
      pause: 'रोकें',
      resume: 'जारी रखें',
      reset: 'रीसेट',
      markComplete: 'पूर्ण चिह्नित करें',
      completed: 'पूर्ण',
      nextSession: 'अगला सेशन',
      sessionList: 'अध्याय के छोटे सेशन',
      addSessionPlaceholder: 'छोटा टॉपिक जोड़ें...',
      addSessionBtn: 'जोड़ें',
      chapterProgress: 'अध्याय प्रगति',
      min: 'मिनट',
      sessionPointsNote: 'प्रति सेशन +25 अंक • अध्याय पूर्ण होने पर +50 बोनस',
      noSessions: 'इस अध्याय में अभी कोई सेशन नहीं है। नीचे जोड़ें!',
      modalTitle: 'अध्याय बनाएं और सेशन में बाँटें',
      chapterNameLabel: 'अध्याय का नाम',
      chapterNamePlaceholder: 'जैसे: गति के नियम',
      sessionsInputLabel: 'छोटे स्टडी सेशन (प्रति पंक्ति एक)',
      sessionsInputPlaceholder: '1. परिचय\n2. मुख्य सूत्र\n3. उदाहरण\n4. अभ्यास प्रश्न',
      createChapterBtn: 'अध्याय सहेजें',
    },
    planner: {
      title: 'स्टडी प्लानर',
      subtitle: 'दैनिक लक्ष्य बनाएं, विषय व्यवस्थित करें और ट्रैक पर रहें।',
      addTaskTitle: 'नया कार्य जोड़ें',
      editTaskTitle: 'कार्य संपादित करें',
      taskNameLabel: 'कार्य विवरण',
      taskNamePlaceholder: 'जैसे: भौतिकी के 15 प्रश्न हल करें',
      subjectLabel: 'विषय',
      chapterLabel: 'अध्याय / टॉपिक (वैकल्पिक)',
      chapterPlaceholder: 'जैसे: सरल रेखा में गति',
      targetMinLabel: 'लक्ष्य समय (मिनट)',
      dateLabel: 'लक्ष्य तिथि',
      saveTask: 'कार्य जोड़ें',
      updateTask: 'अपडेट करें',
      cancel: 'रद्द करें',
      filterAll: 'सभी',
      filterToday: 'आज',
      filterUpcoming: 'आगामी',
      filterCompleted: 'पूर्ण',
      emptyTitle: 'यहाँ अभी कोई कार्य नहीं है',
      emptyDesc: 'शुरुआत करने के लिए ऊपर अपना पहला छोटा अध्ययन कार्य जोड़ें।',
      addSubjectBtn: 'नया विषय जोड़ें',
      newSubjectPlaceholder: 'जैसे: कंप्यूटर साइंस',
      dueLabel: 'तिथि',
    },
    progress: {
      title: 'मेरी प्रगति',
      subtitle: 'अपनी निरंतरता, पढ़ाई के समय और विषय प्रगति को ट्रैक करें।',
      totalSessions: 'कुल सेशन',
      totalChapters: 'पूर्ण अध्याय',
      totalTime: 'कुल पढ़ाई समय',
      studyStreak: 'स्टडी स्ट्रीक',
      dailyProgress: 'दैनिक प्रगति',
      weeklyProgress: 'साप्ताहिक पढ़ाई (पिछले 7 दिन)',
      subjectProgress: 'विषय-वार प्रगति',
      tasksSummary: 'कार्यों का सारांश',
      completedTasks: 'पूर्ण',
      pendingTasks: 'लंबित',
      days: 'दिन',
      mins: 'मिनट',
      hrs: 'घंटे',
      noTasksYet: 'अभी कोई प्लानर कार्य नहीं जोड़ा गया है।',
    },
    rewards: {
      title: 'रिवॉर्ड्स और बैज',
      subtitle: 'वास्तविक पढ़ाई से वर्चुअल अंक और बैज अर्जित करें।',
      totalPoints: 'कुल अर्जित अंक',
      completedChapters: 'पूर्ण अध्याय',
      dailyGoalStatus: 'दैनिक प्रगति',
      badgesTitle: 'उपलब्धि बैज',
      milestonesTitle: 'वर्चुअल स्टडी रैंक',
      unlocked: 'अनलॉक',
      locked: 'लॉक',
      currentRank: 'वर्तमान रैंक',
      nextRank: 'अगली रैंक',
      virtualNote:
        'सभी अंक, बैज और रैंक केवल प्रेरणा के लिए वर्चुअल रिवॉर्ड हैं—इसमें कोई वास्तविक धन या गिफ्ट वाउचर शामिल नहीं है।',
    },
    profile: {
      title: 'छात्र प्रोफ़ाइल और सेटिंग्स',
      subtitle: 'अपनी कक्षा, विषय, भाषा और दैनिक लक्ष्य बदलें।',
      saveChanges: 'परिवर्तन सहेजें',
      savedToast: 'प्रोफ़ाइल सेटिंग्स सहेजी गईं!',
      dataTitle: 'स्टोरेज और अकाउंट डेटा',
      dataNote:
        'डेमो मोड: आपकी प्रगति, कार्य, अंक और सेटिंग्स आपके ब्राउज़र के Local Storage में स्थानीय रूप से सहेजी जाती हैं।',
      resetBtn: 'सभी डेटा रीसेट करें',
      resetConfirmTitle: 'क्या आप सभी प्रगति रीसेट करना चाहते हैं?',
      resetConfirmDesc: 'इससे आपकी प्रोफ़ाइल, सेशन, कार्य, अंक और बैज इस ब्राउज़र से हट जाएंगे।',
      confirmReset: 'हाँ, रीसेट करें',
      cancel: 'रद्द करें',
    },
  },
  kn: {
    appName: 'STUDY AND EARN',
    tagline: 'ಚುರುಕಾಗಿ ಓದಿ. ಪ್ರಗತಿ ಗಮನಿಸಿ. ಬಹುಮಾನ ಗಳಿಸಿ.',
    welcomeMsg: 'ಮರಳಿ ಸ್ವಾಗತ! ನಿಮ್ಮ ಅಧ್ಯಯನದ ಗುರಿಗಳನ್ನು ಸಾಧಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
    nav: {
      home: 'ಮುಖಪುಟ',
      study: 'ಅಧ್ಯಯನ',
      planner: 'ಯೋಜನೆ',
      progress: 'ನನ್ನ ಪ್ರಗತಿ',
      rewards: 'ಬಹುಮಾನಗಳು',
      profile: 'ಪ್ರೊಫೈಲ್',
    },
    onboarding: {
      title: 'STUDY AND EARN ಗೆ ಸ್ವಾಗತ',
      subtitle: '30 ಸೆಕೆಂಡುಗಳಲ್ಲಿ ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಅಧ್ಯಯನ ಜಾಗವನ್ನು ಸಿದ್ಧಪಡಿಸಿ.',
      nameLabel: 'ನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಅಡ್ಡಹೆಸರು',
      namePlaceholder: 'ಉದಾ: ಆರವ್, ದಿಯಾ, ಕಿರಣ್',
      classLabel: 'ನಿಮ್ಮ ತರಗತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      examLabel: 'ಮುಖ್ಯ ಗುರಿ',
      subjectsLabel: 'ನಿಮ್ಮ ವಿಷಯಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      goalLabel: 'ದೈನಂದಿನ ಅಧ್ಯಯನ ಗುರಿ (ಸೆಷನ್ / ದಿನ)',
      langLabel: 'ಆದ್ಯತೆಯ ಭಾಷೆ',
      startBtn: 'ಅಧ್ಯಯನ ಪ್ರಾರಂಭಿಸಿ',
      demoBtn: 'ಡೆಮೋ ಪ್ರೊಫೈಲ್ ಪ್ರಯತ್ನಿಸಿ',
      nameError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      subjectError: 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಂದು ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    },
    home: {
      classLabel: 'ತರಗತಿ',
      todayTarget: 'ಇಂದಿನ ಅಧ್ಯಯನ ಗುರಿ',
      completedSessions: 'ಇಂದು ಪೂರ್ಣಗೊಂಡವು',
      dailyProgress: 'ದೈನಂದಿನ ಪ್ರಗತಿ',
      startStudying: 'ಅಧ್ಯಯನ ಪ್ರಾರಂಭಿಸಿ',
      myProgress: 'ನನ್ನ ಪ್ರಗತಿ',
      rewards: 'ಬಹುಮಾನಗಳು',
      yourSubjects: 'ನಿಮ್ಮ ವಿಷಯಗಳು',
      todaysTasks: 'ಇಂದಿನ ಯೋಜಿತ ಕಾರ್ಯಗಳು',
      noTasksToday: 'ಇಂದಿಗೆ ಯಾವುದೇ ಕಾರ್ಯಗಳನ್ನು ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ.',
      addTaskCta: 'ಯೋಜನೆಯಲ್ಲಿ ಕಾರ್ಯ ಸೇರಿಸಿ',
      sessionsLabel: 'ಸೆಷನ್‌ಗಳು',
      chaptersLabel: 'ಅಧ್ಯಾಯಗಳು',
      streakLabel: 'ದಿನಗಳ ಸ್ಟ್ರೀಕ್',
      pointsLabel: 'ಅಂಕಗಳು',
    },
    study: {
      title: 'ಅಧ್ಯಯನ ಸೆಷನ್',
      selectSubject: 'ವಿಷಯ',
      selectChapter: 'ಅಧ್ಯಾಯ',
      addChapterBtn: 'ಹೊಸ ಅಧ್ಯಾಯ ವಿಭಜಿಸಿ',
      todayTarget: 'ಇಂದಿನ ಗುರಿ',
      timerTitle: 'ಫೋಕಸ್ ಟೈಮರ್',
      start: 'ಪ್ರಾರಂಭಿಸಿ',
      pause: 'ವಿರಾಮ',
      resume: 'ಮುಂದುವರಿಸಿ',
      reset: 'ಮರುಹೊಂದಿಸಿ',
      markComplete: 'ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ',
      completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      nextSession: 'ಮುಂದಿನ ಸೆಷನ್',
      sessionList: 'ಅಧ್ಯಾಯದ ಸಣ್ಣ ಸೆಷನ್‌ಗಳು',
      addSessionPlaceholder: 'ಸಣ್ಣ ವಿಷಯವನ್ನು ಸೇರಿಸಿ...',
      addSessionBtn: 'ಸೇರಿಸಿ',
      chapterProgress: 'ಅಧ್ಯಾಯ ಪ್ರಗತಿ',
      min: 'ನಿಮಿಷ',
      sessionPointsNote: 'ಪ್ರತಿ ಸೆಷನ್ +25 ಅಂಕ • ಅಧ್ಯಾಯ ಪೂರ್ಣ +50 ಬೋನಸ್',
      noSessions: 'ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ಇನ್ನೂ ಸೆಷನ್‌ಗಳಿಲ್ಲ. ಕೆಳಗೆ ಸೇರಿಸಿ!',
      modalTitle: 'ಅಧ್ಯಾಯ ರಚಿಸಿ ಮತ್ತು ವಿಭಜಿಸಿ',
      chapterNameLabel: 'ಅಧ್ಯಾಯದ ಹೆಸರು',
      chapterNamePlaceholder: 'ಉದಾ: ಚಲನೆಯ ನಿಯಮಗಳು',
      sessionsInputLabel: 'ಸಣ್ಣ ಅಧ್ಯಯನ ಸೆಷನ್‌ಗಳು (ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು)',
      sessionsInputPlaceholder: '1. ಪರಿಚಯ\n2. ಪ್ರಮುಖ ಸೂತ್ರಗಳು\n3. ಉದಾಹರಣೆಗಳು\n4. ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು',
      createChapterBtn: 'ಅಧ್ಯಾಯ ಉಳಿಸಿ',
    },
    planner: {
      title: 'ಅಧ್ಯಯನ ಯೋಜಕ',
      subtitle: 'ದೈನಂದಿನ ಗುರಿಗಳನ್ನು ಯೋಜಿಸಿ ಮತ್ತು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಮುಗಿಸಿ.',
      addTaskTitle: 'ಅಧ್ಯಯನ ಕಾರ್ಯ ಸೇರಿಸಿ',
      editTaskTitle: 'ಕಾರ್ಯ ತಿದ್ದುಪಡಿ ಮಾಡಿ',
      taskNameLabel: 'ಕಾರ್ಯದ ವಿವರ',
      taskNamePlaceholder: 'ಉದಾ: ಭೌತಶಾಸ್ತ್ರದ 15 ಪ್ರಶ್ನೆಗಳನ್ನು ಬಿಡಿಸಿ',
      subjectLabel: 'ವಿಷಯ',
      chapterLabel: 'ಅಧ್ಯಾಯ / ವಿಷಯ (ಐಚ್ಛಿಕ)',
      chapterPlaceholder: 'ಉದಾ: ಸರಳ ರೇಖೆಯಲ್ಲಿ ಚಲನೆ',
      targetMinLabel: 'ಗುರಿ ಸಮಯ (ನಿಮಿಷ)',
      dateLabel: 'ಗುರಿ ದಿನಾಂಕ',
      saveTask: 'ಕಾರ್ಯ ಸೇರಿಸಿ',
      updateTask: 'ನವೀಕರಿಸಿ',
      cancel: 'ರದ್ದುಮಾಡಿ',
      filterAll: 'ಎಲ್ಲಾ',
      filterToday: 'ಇಂದು',
      filterUpcoming: 'ಮುಂಬರುವ',
      filterCompleted: 'ಪೂರ್ಣಗೊಂಡವು',
      emptyTitle: 'ಇಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ಕಾರ್ಯಗಳಿಲ್ಲ',
      emptyDesc: 'ಪ್ರಾರಂಭಿಸಲು ಮೇಲೆ ನಿಮ್ಮ ಮೊದಲ ಸಣ್ಣ ಅಧ್ಯಯನ ಕಾರ್ಯವನ್ನು ಸೇರಿಸಿ.',
      addSubjectBtn: 'ಹೊಸ ವಿಷಯ ಸೇರಿಸಿ',
      newSubjectPlaceholder: 'ಉದಾ: ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್',
      dueLabel: 'ದಿನಾಂಕ',
    },
    progress: {
      title: 'ನನ್ನ ಪ್ರಗತಿ',
      subtitle: 'ನಿಮ್ಮ ಸ್ಥಿರತೆ, ಅಧ್ಯಯನದ ಸಮಯ ಮತ್ತು ವಿಷಯದ ಪ್ರಗತಿಯನ್ನು ಗಮನಿಸಿ.',
      totalSessions: 'ಒಟ್ಟು ಸೆಷನ್‌ಗಳು',
      totalChapters: 'ಪೂರ್ಣಗೊಂಡ ಅಧ್ಯಾಯಗಳು',
      totalTime: 'ಒಟ್ಟು ಅಧ್ಯಯನ ಸಮಯ',
      studyStreak: 'ಅಧ್ಯಯನ ಸ್ಟ್ರೀಕ್',
      dailyProgress: 'ದೈನಂದಿನ ಪ್ರಗತಿ',
      weeklyProgress: 'ವಾರದ ಅಧ್ಯಯನ ಚಟುವಟಿಕೆ (ಕಳೆದ 7 ದಿನ)',
      subjectProgress: 'ವಿಷಯವಾರು ಪ್ರಗತಿ',
      tasksSummary: 'ಕಾರ್ಯಗಳ ಸಾರಾಂಶ',
      completedTasks: 'ಪೂರ್ಣಗೊಂಡವು',
      pendingTasks: 'ಬಾಕಿ ಇರುವವು',
      days: 'ದಿನಗಳು',
      mins: 'ನಿಮಿಷ',
      hrs: 'ಗಂಟೆ',
      noTasksYet: 'ಯಾವುದೇ ಯೋಜನೆ ಕಾರ್ಯಗಳನ್ನು ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ.',
    },
    rewards: {
      title: 'ಬಹುಮಾನಗಳು ಮತ್ತು ಬ್ಯಾಡ್ಜ್‌ಗಳು',
      subtitle: 'ನೈಜ ಅಧ್ಯಯನದಿಂದ ವರ್ಚುವಲ್ ಅಂಕಗಳು ಮತ್ತು ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಗಳಿಸಿ.',
      totalPoints: 'ಒಟ್ಟು ಗಳಿಸಿದ ಅಂಕಗಳು',
      completedChapters: 'ಪೂರ್ಣಗೊಂಡ ಅಧ್ಯಾಯಗಳು',
      dailyGoalStatus: 'ದೈನಂದಿನ ಪ್ರಗತಿ',
      badgesTitle: 'ಸಾಧನೆ ಬ್ಯಾಡ್ಜ್‌ಗಳು',
      milestonesTitle: 'ವರ್ಚುವಲ್ ಅಧ್ಯಯನ ಶ್ರೇಣಿಗಳು',
      unlocked: 'ತೆರೆಯಲಾಗಿದೆ',
      locked: 'ಲಾಕ್ ಆಗಿದೆ',
      currentRank: 'ಪ್ರಸ್ತುತ ಶ್ರೇಣಿ',
      nextRank: 'ಮುಂದಿನ ಶ್ರೇಣಿ',
      virtualNote:
        'ಎಲ್ಲಾ ಅಂಕಗಳು, ಬ್ಯಾಡ್ಜ್‌ಗಳು ಮತ್ತು ಶ್ರೇಣಿಗಳು ಪ್ರೇರಣೆಗಾಗಿ ವರ್ಚುವಲ್ ಬಹುಮಾನಗಳಾಗಿವೆ—ಇವು ನೈಜ ಹಣ ಅಥವಾ ವೋಚರ್‌ಗಳಲ್ಲ.',
    },
    profile: {
      title: 'ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      subtitle: 'ನಿಮ್ಮ ತರಗತಿ, ವಿಷಯಗಳು, ಭಾಷೆ ಮತ್ತು ದೈನಂದಿನ ಗುರಿಯನ್ನು ಬದಲಾಯಿಸಿ.',
      saveChanges: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
      savedToast: 'ಪ್ರೊಫೈಲ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ!',
      dataTitle: 'ಸಂಗ್ರಹಣೆ ಮತ್ತು ಖಾತೆ ಡೇಟಾ',
      dataNote:
        'ಡೆಮೋ ಮೋಡ್: ನಿಮ್ಮ ಪ್ರಗತಿ, ಕಾರ್ಯಗಳು, ಅಂಕಗಳು ಮತ್ತು ಆದ್ಯತೆಗಳನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ Local Storage ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.',
      resetBtn: 'ಎಲ್ಲಾ ಪ್ರಗತಿ ಮರುಹೊಂದಿಸಿ',
      resetConfirmTitle: 'ಎಲ್ಲಾ ಅಧ್ಯಯನ ಪ್ರಗತಿಯನ್ನು ಅಳಿಸಬೇಕೇ?',
      resetConfirmDesc: 'ಇದು ಈ ಬ್ರೌಸರ್‌ನಿಂದ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್, ಸೆಷನ್‌ಗಳು, ಕಾರ್ಯಗಳು, ಅಂಕಗಳು ಮತ್ತು ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಅಳಿಸುತ್ತದೆ.',
      confirmReset: 'ಹೌದು, ಮರುಹೊಂದಿಸಿ',
      cancel: 'ರದ್ದುಮಾಡಿ',
    },
  },
};

// ============================================================================
// 2. CONSTANTS, STARTER SYLLABUS & BADGES
// ============================================================================
const STORAGE_KEY = 'study_and_earn_app_v1';

const CLASSES = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
const EXAM_GOALS = ['Regular Daily Studies', 'School Examinations', 'Class 10 / 12 Boards', 'JEE', 'NEET', 'KCET'];

const SUBSCRIPTION_PLANS = [
  {
    id: 'trial-2',
    name: '₹2 Starter Trial',
    priceLabel: '₹2 trial, then ₹100/mo',
    badge: 'Try First',
    desc: 'Start with a ₹2 trial, then ₹100/month for daily study tracking & NCERT notes.',
  },
  {
    id: 'class-11',
    name: 'Class 11 Full Package',
    priceLabel: '₹120/month',
    badge: 'Class 11',
    desc: 'All Class 11 NCERT chapters, study timer, and chapter-wise practice sets.',
  },
  {
    id: 'class-12',
    name: 'Class 12 Full Package',
    priceLabel: '₹130/month',
    badge: 'Class 12',
    desc: 'All Class 12 NCERT chapters, board exam papers, and chapter-wise PYQs.',
  },
  {
    id: 'combo-monthly',
    name: 'All-in-One Combo (Monthly)',
    priceLabel: '₹150/month',
    badge: 'Popular',
    desc: 'Class 11 & 12 Boards + JEE, NEET & KCET 15-year PYQ bank + extra hard questions.',
  },
  {
    id: 'combo-yearly',
    name: 'All-in-One Combo (Whole Year)',
    priceLabel: '₹299/year',
    badge: 'Best Value',
    desc: 'Full-year access to Class 11 & 12 Boards, JEE, NEET & KCET PYQs and Focus Lock tests.',
  },
];

const VOUCHER_CATALOG = [
  { id: 'v-gift-10', title: 'Student Study Store Voucher', amountInr: 10, coins: 100, prefix: 'STUDY10' },
  { id: 'v-prep-25', title: 'NCERT & Test Prep Voucher', amountInr: 25, coins: 250, prefix: 'NCERT25' },
  { id: 'v-book-50', title: 'Books & Stationery Voucher', amountInr: 50, coins: 500, prefix: 'BOOKS50' },
];

const PYQ_YEARS = Array.from({ length: 15 }, (_, i) => 2025 - i); // 2025 down to 2011

const NCERT_SYLLABUS_MAP = {
  'Class 9': {
    physics: ['Motion', 'Force and Laws of Motion', 'Gravitation', 'Work and Energy', 'Sound'],
    chemistry: ['Matter in Our Surroundings', 'Is Matter Around Us Pure?', 'Atoms and Molecules', 'Structure of the Atom'],
    biology: ['The Fundamental Unit of Life', 'Tissues', 'Improvement in Food Resources'],
    mathematics: [
      'Number Systems', 'Polynomials', 'Coordinate Geometry', 'Linear Equations in Two Variables',
      "Introduction to Euclid's Geometry", 'Lines and Angles', 'Triangles', 'Quadrilaterals',
      'Circles', "Heron's Formula", 'Surface Areas and Volumes', 'Statistics',
    ],
    english: ['Beehive Prose & Poetry', 'Moments Supplementary Reader', 'Grammar & Writing Skills'],
  },
  'Class 10': {
    physics: ['Light – Reflection and Refraction', 'The Human Eye and the Colourful World', 'Electricity', 'Magnetic Effects of Electric Current'],
    chemistry: ['Chemical Reactions and Equations', 'Acids, Bases and Salts', 'Metals and Non-metals', 'Carbon and its Compounds'],
    biology: ['Life Processes', 'Control and Coordination', 'How do Organisms Reproduce?', 'Heredity', 'Our Environment'],
    mathematics: [
      'Real Numbers', 'Polynomials', 'Pair of Linear Equations in Two Variables', 'Quadratic Equations',
      'Arithmetic Progressions', 'Triangles', 'Coordinate Geometry', 'Introduction to Trigonometry',
      'Some Applications of Trigonometry', 'Circles', 'Areas Related to Circles', 'Surface Areas and Volumes',
      'Statistics', 'Probability',
    ],
    english: ['First Flight Prose & Poetry', 'Footprints Without Feet', 'Reading Comprehension & Board Grammar'],
  },
  'Class 11': {
    physics: [
      'Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane', 'Laws of Motion',
      'Work, Energy and Power', 'System of Particles and Rotational Motion', 'Gravitation',
      'Mechanical Properties of Solids', 'Mechanical Properties of Fluids', 'Thermal Properties of Matter',
      'Thermodynamics', 'Kinetic Theory', 'Oscillations', 'Waves',
    ],
    chemistry: [
      'Some Basic Concepts of Chemistry', 'Structure of Atom', 'Classification of Elements and Periodicity',
      'Chemical Bonding and Molecular Structure', 'Thermodynamics', 'Equilibrium', 'Redox Reactions',
      'Organic Chemistry – Basic Principles & Techniques', 'Hydrocarbons',
    ],
    mathematics: [
      'Sets', 'Relations and Functions', 'Trigonometric Functions', 'Complex Numbers and Quadratic Equations',
      'Linear Inequalities', 'Permutations and Combinations', 'Binomial Theorem', 'Sequences and Series',
      'Straight Lines', 'Conic Sections', 'Introduction to Three Dimensional Geometry',
      'Limits and Derivatives', 'Statistics', 'Probability',
    ],
    biology: [
      'The Living World', 'Biological Classification', 'Plant Kingdom', 'Animal Kingdom',
      'Morphology of Flowering Plants', 'Anatomy of Flowering Plants', 'Structural Organisation in Animals',
      'Cell: The Unit of Life', 'Biomolecules', 'Cell Cycle and Cell Division', 'Photosynthesis in Higher Plants',
      'Respiration in Plants', 'Plant Growth and Development', 'Breathing and Exchange of Gases',
      'Body Fluids and Circulation', 'Excretory Products and their Elimination', 'Locomotion and Movement',
      'Neural Control and Coordination', 'Chemical Coordination and Integration',
    ],
    english: ['Hornbill Prose & Poetry', 'Snapshots Supplementary', 'Reading Comprehension & Writing'],
  },
  'Class 12': {
    physics: [
      'Electric Charges and Fields', 'Electrostatic Potential and Capacitance', 'Current Electricity',
      'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction',
      'Alternating Current', 'Electromagnetic Waves', 'Ray Optics and Optical Instruments',
      'Wave Optics', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics',
    ],
    chemistry: [
      'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'The d- and f-Block Elements',
      'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers',
      'Aldehydes, Ketones and Carboxylic Acids', 'Amines', 'Biomolecules',
    ],
    mathematics: [
      'Relations and Functions', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants',
      'Continuity and Differentiability', 'Application of Derivatives', 'Integrals',
      'Application of Integrals', 'Differential Equations', 'Vector Algebra',
      'Three Dimensional Geometry', 'Linear Programming', 'Probability',
    ],
    biology: [
      'Sexual Reproduction in Flowering Plants', 'Human Reproduction', 'Reproductive Health',
      'Principles of Inheritance and Variation', 'Molecular Basis of Inheritance', 'Evolution',
      'Human Health and Disease', 'Microbes in Human Welfare', 'Biotechnology: Principles and Processes',
      'Biotechnology and its Applications', 'Organisms and Populations', 'Ecosystem',
      'Biodiversity and Conservation',
    ],
    english: ['Flamingo Prose & Poetry', 'Vistas Supplementary', 'Unseen Passages & Board Writing'],
  },
};

function buildNcertChapters() {
  const list = [];
  Object.entries(NCERT_SYLLABUS_MAP).forEach(([className, subjMap]) => {
    const clsSlug = className.toLowerCase().replace(/\s+/g, '');
    Object.entries(subjMap).forEach(([subjectId, titles]) => {
      titles.forEach((title, idx) => {
        const isMotion11 = className === 'Class 11' && subjectId === 'physics' && title === 'Motion in a Straight Line';
        const isAtom11 = className === 'Class 11' && subjectId === 'chemistry' && title === 'Structure of Atom';
        const isQuad10 = className === 'Class 10' && subjectId === 'mathematics' && title === 'Quadratic Equations';
        const isCell11 = className === 'Class 11' && subjectId === 'biology' && title === 'Cell: The Unit of Life';
        const isEng10 = className === 'Class 10' && subjectId === 'english' && title === 'Reading Comprehension & Board Grammar';

        let id = `${clsSlug}-${subjectId}-${idx + 1}`;
        let sessions = [
          { id: `${id}-s1`, title: 'NCERT concepts & definitions', durationMin: 20, completed: false, completedAt: null },
          { id: `${id}-s2`, title: 'Key formulas, reactions & diagrams', durationMin: 25, completed: false, completedAt: null },
          { id: `${id}-s3`, title: 'Solved NCERT examples', durationMin: 20, completed: false, completedAt: null },
          { id: `${id}-s4`, title: '15-Year PYQs & extra practice', durationMin: 25, completed: false, completedAt: null },
        ];

        if (isMotion11) {
          id = 'phy-motion';
          sessions = [
            { id: 'phy-m-1', title: 'Introduction and basic concepts', durationMin: 20, completed: false, completedAt: null },
            { id: 'phy-m-2', title: 'Distance and displacement', durationMin: 20, completed: false, completedAt: null },
            { id: 'phy-m-3', title: 'Speed and velocity', durationMin: 25, completed: false, completedAt: null },
            { id: 'phy-m-4', title: 'Acceleration', durationMin: 25, completed: false, completedAt: null },
            { id: 'phy-m-5', title: 'Practice questions & PYQs', durationMin: 30, completed: false, completedAt: null },
          ];
        } else if (isAtom11) {
          id = 'chem-atom';
          sessions = [
            { id: 'chem-a-1', title: 'Sub-atomic particles & discovery', durationMin: 20, completed: false, completedAt: null },
            { id: 'chem-a-2', title: 'Bohr model of hydrogen atom', durationMin: 25, completed: false, completedAt: null },
            { id: 'chem-a-3', title: 'Quantum numbers & orbitals', durationMin: 25, completed: false, completedAt: null },
            { id: 'chem-a-4', title: 'Electronic configuration & PYQs', durationMin: 20, completed: false, completedAt: null },
          ];
        } else if (isQuad10) {
          id = 'math-quad';
          sessions = [
            { id: 'math-q-1', title: 'Standard form & roots concept', durationMin: 20, completed: false, completedAt: null },
            { id: 'math-q-2', title: 'Factorization & quadratic formula', durationMin: 25, completed: false, completedAt: null },
            { id: 'math-q-3', title: 'Discriminant & nature of roots', durationMin: 20, completed: false, completedAt: null },
            { id: 'math-q-4', title: 'Word problems & board PYQs', durationMin: 30, completed: false, completedAt: null },
          ];
        } else if (isCell11) {
          id = 'bio-cell';
          sessions = [
            { id: 'bio-c-1', title: 'Cell theory & overview', durationMin: 20, completed: false, completedAt: null },
            { id: 'bio-c-2', title: 'Prokaryotic vs Eukaryotic cells', durationMin: 25, completed: false, completedAt: null },
            { id: 'bio-c-3', title: 'Cell organelles & diagrams', durationMin: 25, completed: false, completedAt: null },
            { id: 'bio-c-4', title: 'NCERT diagram & NEET PYQs', durationMin: 20, completed: false, completedAt: null },
          ];
        } else if (isEng10) {
          id = 'eng-comp';
          sessions = [
            { id: 'eng-c-1', title: 'Skimming & scanning passages', durationMin: 20, completed: false, completedAt: null },
            { id: 'eng-c-2', title: 'Tenses & active-passive voice', durationMin: 20, completed: false, completedAt: null },
            { id: 'eng-c-3', title: 'Timed board comprehension practice', durationMin: 25, completed: false, completedAt: null },
          ];
        }
        list.push({
          id,
          subjectId,
          studentClass: className,
          title,
          pyqCompleted: false,
          sessions,
        });
      });
    });
  });
  return list;
}

const PYQ_QUESTION_BANK = [
  // Physics
  {
    id: 'pyq-phy-1',
    subjectId: 'physics',
    exam: 'JEE',
    year: 2024,
    difficulty: 'Standard',
    topic: 'Motion in a Straight Line',
    question: 'A particle starts from rest with uniform acceleration 4 m/s². What distance does it cover in the first 5 seconds?',
    options: ['20 m', '40 m', '50 m', '100 m'],
    answerIndex: 2,
    explanation: 'Using s = ut + (1/2)at² = 0 + 0.5 × 4 × 25 = 50 m.',
  },
  {
    id: 'pyq-phy-2',
    subjectId: 'physics',
    exam: 'JEE',
    year: 2021,
    difficulty: 'Hard',
    topic: 'Motion in a Straight Line',
    question: 'A body covers one-third of a straight path at speed v₁, the next one-third at v₂, and the final one-third at v₃. What is its average speed?',
    options: ['(v₁ + v₂ + v₃)/3', '3v₁v₂v₃ / (v₁v₂ + v₂v₃ + v₃v₁)', '(v₁v₂v₃)^(1/3)', '(v₁ + v₃)/2'],
    answerIndex: 1,
    explanation: 'Total distance = d; total time = d/(3v₁) + d/(3v₂) + d/(3v₃), giving harmonic mean 3v₁v₂v₃ / (v₁v₂ + v₂v₃ + v₃v₁).',
  },
  {
    id: 'pyq-phy-3',
    subjectId: 'physics',
    exam: 'KCET',
    year: 2019,
    difficulty: 'Standard',
    topic: 'Electricity & Current Electricity',
    question: 'Three resistors of 6 Ω each are connected in parallel. What is their equivalent resistance?',
    options: ['18 Ω', '6 Ω', '3 Ω', '2 Ω'],
    answerIndex: 3,
    explanation: '1/Req = 1/6 + 1/6 + 1/6 = 3/6 = 1/2, so Req = 2 Ω.',
  },
  {
    id: 'pyq-phy-4',
    subjectId: 'physics',
    exam: 'NEET',
    year: 2016,
    difficulty: 'Hard',
    topic: 'Gravitation & Optics',
    question: 'If the radius of the Earth were to shrink by 2% while its mass remained unchanged, by approximately how much would acceleration due to gravity g increase?',
    options: ['1%', '2%', '4%', '8%'],
    answerIndex: 2,
    explanation: 'Since g = GM/R², Δg/g ≈ -2(ΔR/R) = +4%.',
  },
  {
    id: 'pyq-phy-5',
    subjectId: 'physics',
    exam: 'Boards',
    year: 2013,
    difficulty: 'Standard',
    topic: 'Light – Reflection and Refraction',
    question: 'An object is placed at the centre of curvature of a concave mirror. Where is the image formed?',
    options: ['At the focus', 'At the centre of curvature', 'Between pole and focus', 'At infinity'],
    answerIndex: 1,
    explanation: 'For a concave mirror, an object at C produces a real, inverted, same-size image at C.',
  },
  // Chemistry
  {
    id: 'pyq-chem-1',
    subjectId: 'chemistry',
    exam: 'NEET',
    year: 2023,
    difficulty: 'Standard',
    topic: 'Structure of Atom',
    question: 'What is the maximum number of electrons that can be accommodated in a shell with principal quantum number n = 3?',
    options: ['8', '18', '32', '9'],
    answerIndex: 1,
    explanation: 'Maximum electrons in shell n is 2n² = 2 × 3² = 18.',
  },
  {
    id: 'pyq-chem-2',
    subjectId: 'chemistry',
    exam: 'JEE',
    year: 2018,
    difficulty: 'Hard',
    topic: 'Chemical Kinetics',
    question: 'For a first-order reaction, the half-life is 69.3 seconds. What is the rate constant k?',
    options: ['0.01 s⁻¹', '0.1 s⁻¹', '1.0 s⁻¹', '0.001 s⁻¹'],
    answerIndex: 0,
    explanation: 'k = 0.693 / t₁/₂ = 0.693 / 69.3 = 0.01 s⁻¹.',
  },
  {
    id: 'pyq-chem-3',
    subjectId: 'chemistry',
    exam: 'KCET',
    year: 2015,
    difficulty: 'Standard',
    topic: 'Acids, Bases and Salts',
    question: 'What is the pH of a 0.001 M HCl aqueous solution at 25°C?',
    options: ['1', '2', '3', '11'],
    answerIndex: 2,
    explanation: '[H⁺] = 10⁻³ M, so pH = -log₁₀(10⁻³) = 3.',
  },
  {
    id: 'pyq-chem-4',
    subjectId: 'chemistry',
    exam: 'Boards',
    year: 2011,
    difficulty: 'Hard',
    topic: 'Electrochemistry',
    question: 'How many Faradays of electricity are required to reduce 1 mole of Cr₂O₇²⁻ to Cr³⁺ in acidic medium?',
    options: ['2 F', '3 F', '6 F', '12 F'],
    answerIndex: 2,
    explanation: 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O requires 6 moles of electrons = 6 F.',
  },
  // Mathematics
  {
    id: 'pyq-math-1',
    subjectId: 'mathematics',
    exam: 'Boards',
    year: 2025,
    difficulty: 'Standard',
    topic: 'Quadratic Equations',
    question: 'For what value of k does the quadratic equation x² - 6x + k = 0 have equal real roots?',
    options: ['6', '9', '12', '36'],
    answerIndex: 1,
    explanation: 'Discriminant D = b² - 4ac = 36 - 4k = 0 ⇒ k = 9.',
  },
  {
    id: 'pyq-math-2',
    subjectId: 'mathematics',
    exam: 'JEE',
    year: 2022,
    difficulty: 'Hard',
    topic: 'Limits and Derivatives',
    question: 'Evaluate lim (x → 0) [ (sin 5x) / (3x) ].',
    options: ['3/5', '5/3', '1', '0'],
    answerIndex: 1,
    explanation: 'Multiply numerator & denominator by 5: (5/3) × lim(sin 5x / 5x) = 5/3.',
  },
  {
    id: 'pyq-math-3',
    subjectId: 'mathematics',
    exam: 'KCET',
    year: 2017,
    difficulty: 'Standard',
    topic: 'Matrices & Determinants',
    question: 'If A is a 3×3 matrix with |A| = 4, what is the value of |2A|?',
    options: ['8', '16', '32', '64'],
    answerIndex: 2,
    explanation: 'For an n×n matrix, |kA| = kⁿ|A| = 2³ × 4 = 32.',
  },
  {
    id: 'pyq-math-4',
    subjectId: 'mathematics',
    exam: 'Extra',
    year: 2012,
    difficulty: 'Hard',
    topic: 'Integrals',
    question: 'What is the value of the definite integral ∫₀^(π/2) sin²(x) dx?',
    options: ['π/2', 'π/4', '1/2', '1'],
    answerIndex: 1,
    explanation: 'Using King property, I + I = ∫₀^(π/2) (sin²x + cos²x) dx = π/2 ⇒ I = π/4.',
  },
  // Biology
  {
    id: 'pyq-bio-1',
    subjectId: 'biology',
    exam: 'NEET',
    year: 2024,
    difficulty: 'Standard',
    topic: 'Cell: The Unit of Life',
    question: 'Which cell organelle is known as the powerhouse of the cell because it synthesizes ATP through aerobic respiration?',
    options: ['Golgi apparatus', 'Mitochondria', 'Lysosome', 'Ribosome'],
    answerIndex: 1,
    explanation: 'Mitochondria carry out oxidative phosphorylation to produce ATP.',
  },
  {
    id: 'pyq-bio-2',
    subjectId: 'biology',
    exam: 'NEET',
    year: 2020,
    difficulty: 'Hard',
    topic: 'Molecular Basis of Inheritance',
    question: 'In DNA replication, which enzyme synthesizes the new DNA strand in the 5′ → 3′ direction?',
    options: ['DNA helicase', 'DNA polymerase', 'DNA ligase', 'Topoisomerase'],
    answerIndex: 1,
    explanation: 'DNA-dependent DNA polymerase catalyzes polymerization strictly in the 5′ → 3′ direction.',
  },
  {
    id: 'pyq-bio-3',
    subjectId: 'biology',
    exam: 'KCET',
    year: 2014,
    difficulty: 'Standard',
    topic: 'Photosynthesis in Higher Plants',
    question: 'In C4 plants, which enzyme catalyzes the primary fixation of CO₂ in mesophyll cells?',
    options: ['RuBisCO', 'PEP carboxylase', 'ATP synthase', 'Catalase'],
    answerIndex: 1,
    explanation: 'PEPcase fixes CO₂ into oxaloacetic acid (4-carbon compound) in mesophyll cells.',
  },
  // English
  {
    id: 'pyq-eng-1',
    subjectId: 'english',
    exam: 'Boards',
    year: 2023,
    difficulty: 'Standard',
    topic: 'Grammar & Active-Passive Voice',
    question: 'Choose the correct passive voice for: "The teacher explained the theorem clearly."',
    options: [
      'The theorem is explained clearly by the teacher.',
      'The theorem was explained clearly by the teacher.',
      'The theorem has been explained by the teacher.',
      'The theorem were explained clearly by the teacher.',
    ],
    answerIndex: 1,
    explanation: 'Simple past active ("explained") converts to "was/were + past participle" ("was explained").',
  },
  {
    id: 'pyq-eng-2',
    subjectId: 'english',
    exam: 'Extra',
    year: 2015,
    difficulty: 'Hard',
    topic: 'Reading Comprehension & Vocabulary',
    question: 'Which word is the closest synonym to "meticulous" in an academic passage?',
    options: ['Careless', 'Thorough and precise', 'Temporary', 'Uncertain'],
    answerIndex: 1,
    explanation: '"Meticulous" means showing great attention to detail; very thorough and precise.',
  },
];

const DEFAULT_SUBJECTS = [
  { id: 'physics', name: 'Physics', color: '#2563EB', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: 'Atom' },
  { id: 'chemistry', name: 'Chemistry', color: '#0891B2', bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-cyan-200', icon: 'FlaskConical' },
  { id: 'mathematics', name: 'Mathematics', color: '#4F46E5', bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', icon: 'Calculator' },
  { id: 'biology', name: 'Biology', color: '#059669', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: 'Dna' },
  { id: 'english', name: 'English', color: '#D97706', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: 'BookText' },
];

const INITIAL_CHAPTERS = buildNcertChapters();

const BADGE_DEFINITIONS = [
  {
    id: 'first-step',
    title: 'First Step',
    desc: 'Complete your first study session.',
    bonusPoints: 20,
    icon: 'Zap',
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'focus-master',
    title: 'Focus Master',
    desc: 'Complete 3 study sessions in one day.',
    bonusPoints: 50,
    icon: 'Flame',
    accent: 'from-amber-500 to-orange-600',
  },
  {
    id: 'consistency-champion',
    title: 'Consistency Champion',
    desc: 'Study consistently for 5 days.',
    bonusPoints: 100,
    icon: 'Trophy',
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'chapter-finisher',
    title: 'Chapter Finisher',
    desc: 'Complete all sessions in a chapter.',
    bonusPoints: 75,
    icon: 'BookOpen',
    accent: 'from-violet-500 to-purple-600',
  },
  {
    id: 'weekly-star',
    title: 'Weekly Star',
    desc: 'Reach your weekly study session goal.',
    bonusPoints: 100,
    icon: 'Star',
    accent: 'from-sky-500 to-blue-600',
  },
  {
    id: 'planner-pro',
    title: 'Planner Pro',
    desc: 'Complete 3 planned study tasks.',
    bonusPoints: 40,
    icon: 'CheckCircle2',
    accent: 'from-cyan-500 to-blue-600',
  },
];

const STUDY_RANKS = [
  { name: 'Curious Starter', minPoints: 0, badge: 'Level 1' },
  { name: 'Focused Learner', minPoints: 100, badge: 'Level 2' },
  { name: 'Syllabus Builder', minPoints: 250, badge: 'Level 3' },
  { name: 'Board & Exam Ready', minPoints: 500, badge: 'Level 4' },
  { name: 'Master Scholar', minPoints: 1000, badge: 'Level 5' },
];

// ============================================================================
// 3. HELPERS
// ============================================================================
function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getLast7Days() {
  const days = [];
  const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  for (let i = 6; i >= 0; i--) {
    const dt = new Date();
    dt.setDate(dt.getDate() - i);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    days.push({
      iso: `${y}-${m}-${d}`,
      label: i === 0 ? 'Today' : weekdayNames[dt.getDay()],
    });
  }
  return days;
}

function calculateStreak(activityLog) {
  const dates = Object.keys(activityLog || {}).filter((d) => (activityLog[d]?.sessions || 0) > 0);
  if (dates.length === 0) return 0;
  const dateSet = new Set(dates);
  let streak = 0;
  const cursor = new Date();
  const todayIso = getTodayISO();
  // If user hasn't studied today yet, check if yesterday keeps streak alive
  if (!dateSet.has(todayIso)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const iso = `${y}-${m}-${d}`;
    if (dateSet.has(iso)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function formatTimeMMSS(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveAppState(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage unavailable in restricted browser mode
  }
}

function clearAppState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

function SubjectIcon({ name, className = 'w-5 h-5' }) {
  switch (name) {
    case 'Atom':
      return <Atom className={className} />;
    case 'FlaskConical':
      return <FlaskConical className={className} />;
    case 'Calculator':
      return <Calculator className={className} />;
    case 'Dna':
      return <Dna className={className} />;
    case 'BookText':
      return <BookText className={className} />;
    default:
      return <Layers className={className} />;
  }
}

function BadgeIcon({ name, className = 'w-6 h-6' }) {
  switch (name) {
    case 'Zap':
      return <Zap className={className} />;
    case 'Flame':
      return <Flame className={className} />;
    case 'Trophy':
      return <Trophy className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'Star':
      return <Star className={className} />;
    default:
      return <CheckCircle2 className={className} />;
  }
}

function AppLogo({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-900/30 shrink-0">
        <GraduationCap className="w-5 h-5 text-white" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="font-extrabold tracking-tight text-sm sm:text-base">STUDY AND EARN</div>
          <div className="text-[11px] opacity-75 hidden sm:block">Study Smart • Earn Rewards</div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. DEFAULT STATE FACTORY
// ============================================================================
function createInitialState() {
  return {
    onboarded: false,
    profile: {
      name: '',
      studentClass: 'Class 10',
      examGoal: 'Class 10 / 12 Boards',
      selectedSubjects: ['physics', 'chemistry', 'mathematics', 'biology', 'english'],
      dailyGoal: 4,
      language: 'en',
      planId: 'trial-2',
    },
    subjects: DEFAULT_SUBJECTS,
    chapters: INITIAL_CHAPTERS,
    tasks: [],
    points: 0,
    unlockedBadges: {}, // { [badgeId]: isoDate }
    activityLog: {}, // { 'YYYY-MM-DD': { sessions: number, minutes: number } }
    totalMinutes: 0,
    totalSessionsCompleted: 0,
    paymentMethods: [],
    withdrawals: [],
    solvedPyqIds: [],
  };
}

// ============================================================================
// 5. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [state, setState] = useState(() => {
    const saved = loadSavedState();
    if (saved && saved.profile) {
      const base = createInitialState();
      const existingIds = new Set((saved.chapters || []).map((c) => c.id));
      const mergedChapters = [
        ...(saved.chapters || []),
        ...base.chapters.filter((c) => !existingIds.has(c.id)),
      ];
      return {
        ...base,
        ...saved,
        chapters: mergedChapters,
        profile: { ...base.profile, ...saved.profile },
      };
    }
    return createInitialState();
  });

  const [activeTab, setActiveTab] = useState('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState('physics');
  const [selectedChapterId, setSelectedChapterId] = useState('phy-motion');
  const [activeSessionId, setActiveSessionId] = useState('phy-m-1');

  // Study Timer State
  const [timerDurationMin, setTimerDurationMin] = useState(20);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [timerStatus, setTimerStatus] = useState('idle'); // 'idle' | 'running' | 'paused'
  const timerRef = useRef(null);

  // Notifications & Modals
  const [toast, setToast] = useState(null);
  const [badgeModal, setBadgeModal] = useState(null);
  const [showChapterModal, setShowChapterModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [focusTestConfig, setFocusTestConfig] = useState(null);

  // Sync to localStorage on every state update
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Translations helper
  const lang = state.profile.language || 'en';
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Toast helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(id);
  }, [toast]);

  // Timer Effect
  useEffect(() => {
    if (timerStatus !== 'running') {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setTimerStatus('idle');
          showToast('Timer complete! Click "Mark as Completed" to earn your points.', 'success');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerStatus]);

  // Derived Metrics
  const todayISO = getTodayISO();
  const todayStats = state.activityLog[todayISO] || { sessions: 0, minutes: 0 };
  const dailyGoal = Math.max(1, Number(state.profile.dailyGoal) || 4);
  const dailyPercent = Math.min(100, Math.round((todayStats.sessions / dailyGoal) * 100));
  const streak = useMemo(() => calculateStreak(state.activityLog), [state.activityLog]);

  const completedChaptersCount = useMemo(() => {
    return state.chapters.filter(
      (ch) => ch.sessions.length > 0 && ch.sessions.every((s) => s.completed)
    ).length;
  }, [state.chapters]);

  const activeSubjects = useMemo(() => {
    const selected = state.profile.selectedSubjects || [];
    const filtered = state.subjects.filter((s) => selected.includes(s.id));
    return filtered.length > 0 ? filtered : state.subjects;
  }, [state.subjects, state.profile.selectedSubjects]);

  const weeklyChartData = useMemo(() => {
    return getLast7Days().map((d) => ({
      day: d.label,
      iso: d.iso,
      sessions: state.activityLog[d.iso]?.sessions || 0,
      minutes: state.activityLog[d.iso]?.minutes || 0,
    }));
  }, [state.activityLog]);

  const weeklySessionsTotal = useMemo(
    () => weeklyChartData.reduce((sum, d) => sum + d.sessions, 0),
    [weeklyChartData]
  );

  // Badge evaluation helper
  const evaluateBadges = (nextState) => {
    const unlocked = { ...(nextState.unlockedBadges || {}) };
    const newlyUnlocked = [];
    const todayLog = nextState.activityLog[todayISO] || { sessions: 0, minutes: 0 };
    const activeDaysCount = Object.keys(nextState.activityLog || {}).filter(
      (k) => (nextState.activityLog[k]?.sessions || 0) > 0
    ).length;
    const completedChaps = nextState.chapters.filter(
      (ch) => ch.sessions.length > 0 && ch.sessions.every((s) => s.completed)
    ).length;
    const weekTotal = getLast7Days().reduce(
      (sum, d) => sum + (nextState.activityLog[d.iso]?.sessions || 0),
      0
    );
    const weeklyTarget = Math.max(1, (nextState.profile.dailyGoal || 4) * 5);
    const completedTasksCount = nextState.tasks.filter((tk) => tk.completed).length;

    const checks = [
      { id: 'first-step', met: nextState.totalSessionsCompleted >= 1 },
      { id: 'focus-master', met: todayLog.sessions >= 3 },
      { id: 'consistency-champion', met: activeDaysCount >= 5 },
      { id: 'chapter-finisher', met: completedChaps >= 1 },
      { id: 'weekly-star', met: weekTotal >= weeklyTarget },
      { id: 'planner-pro', met: completedTasksCount >= 3 },
    ];

    let bonusPts = 0;
    checks.forEach(({ id, met }) => {
      if (met && !unlocked[id]) {
        const def = BADGE_DEFINITIONS.find((b) => b.id === id);
        unlocked[id] = todayISO;
        if (def) {
          bonusPts += def.bonusPoints;
          newlyUnlocked.push(def);
        }
      }
    });

    return {
      updatedState: {
        ...nextState,
        unlockedBadges: unlocked,
        points: nextState.points + bonusPts,
      },
      newlyUnlocked,
    };
  };

  // Navigate to Study screen for a specific subject
  const openSubjectInStudy = (subjectId) => {
    setSelectedSubjectId(subjectId);
    const matchingChapters = state.chapters.filter((c) => c.subjectId === subjectId);
    if (matchingChapters.length > 0) {
      const ch = matchingChapters[0];
      setSelectedChapterId(ch.id);
      const firstIncomplete = ch.sessions.find((s) => !s.completed) || ch.sessions[0];
      if (firstIncomplete) {
        setActiveSessionId(firstIncomplete.id);
        setTimerDurationMin(firstIncomplete.durationMin || 20);
        setSecondsLeft((firstIncomplete.durationMin || 20) * 60);
        setTimerStatus('idle');
      }
    } else {
      setSelectedChapterId('');
      setActiveSessionId('');
    }
    setActiveTab('study');
  };

  // Complete active study session
  const handleCompleteSession = (chapterId, sessionId) => {
    const chapter = state.chapters.find((c) => c.id === chapterId);
    if (!chapter) return;
    const session = chapter.sessions.find((s) => s.id === sessionId);
    if (!session || session.completed) return;

    const elapsedMin = Math.max(
      1,
      Math.round((timerDurationMin * 60 - secondsLeft) / 60) || session.durationMin || 20
    );
    const loggedMinutes = timerStatus === 'idle' && secondsLeft === timerDurationMin * 60
      ? session.durationMin || 20
      : elapsedMin;

    const wasChapterAlreadyComplete =
      chapter.sessions.length > 0 && chapter.sessions.every((s) => s.completed);

    const nextChapters = state.chapters.map((c) => {
      if (c.id !== chapterId) return c;
      return {
        ...c,
        sessions: c.sessions.map((s) =>
          s.id === sessionId ? { ...s, completed: true, completedAt: todayISO } : s
        ),
      };
    });

    const updatedChapter = nextChapters.find((c) => c.id === chapterId);
    const isNowChapterComplete =
      !wasChapterAlreadyComplete &&
      updatedChapter.sessions.length > 0 &&
      updatedChapter.sessions.every((s) => s.completed);

    const earnedPoints = 25 + (isNowChapterComplete ? 50 : 0);

    const prevToday = state.activityLog[todayISO] || { sessions: 0, minutes: 0 };
    const draftState = {
      ...state,
      chapters: nextChapters,
      points: state.points + earnedPoints,
      totalSessionsCompleted: state.totalSessionsCompleted + 1,
      totalMinutes: state.totalMinutes + loggedMinutes,
      activityLog: {
        ...state.activityLog,
        [todayISO]: {
          sessions: prevToday.sessions + 1,
          minutes: prevToday.minutes + loggedMinutes,
        },
      },
    };

    const { updatedState, newlyUnlocked } = evaluateBadges(draftState);
    setState(updatedState);
    setTimerStatus('idle');

    if (newlyUnlocked.length > 0) {
      setBadgeModal(newlyUnlocked[0]);
    } else if (isNowChapterComplete) {
      showToast(`Chapter completed! +${earnedPoints} points earned.`, 'success');
    } else {
      showToast(`Session completed! +${earnedPoints} points earned.`, 'success');
    }
  };

  // Toggle Planner Task Complete (+15 extra coins)
  const handleToggleTask = (taskId) => {
    const task = state.tasks.find((tk) => tk.id === taskId);
    if (!task) return;
    const nextCompleted = !task.completed;
    const pointDelta = nextCompleted ? 15 : -15;

    const draftState = {
      ...state,
      tasks: state.tasks.map((tk) =>
        tk.id === taskId ? { ...tk, completed: nextCompleted } : tk
      ),
      points: Math.max(0, state.points + pointDelta),
    };

    const { updatedState, newlyUnlocked } = evaluateBadges(draftState);
    setState(updatedState);
    if (newlyUnlocked.length > 0) {
      setBadgeModal(newlyUnlocked[0]);
    } else if (nextCompleted) {
      showToast('Task completed on time! +15 extra coins earned.', 'success');
    }
  };

  // Missed study penalty (-10 coins)
  const handleMissedStudyPenalty = (taskId, reasonText) => {
    setState((prev) => ({
      ...prev,
      points: Math.max(0, prev.points - 10),
      tasks: taskId
        ? prev.tasks.map((tk) => (tk.id === taskId ? { ...tk, penalized: true } : tk))
        : prev.tasks,
    }));
    showToast(reasonText || 'Missed scheduled study time: -10 coins deducted.', 'info');
  };

  // Focus Lock PYQ & Hard Question Test completion handler
  const handleFinishFocusTest = ({ chapterId, solvedIds, hardSolvedCount, completedAll, abandoned }) => {
    if (abandoned) {
      setState((prev) => ({
        ...prev,
        points: Math.max(0, prev.points - 10),
      }));
      setFocusTestConfig(null);
      showToast('Test ended before solving: -10 coins penalty applied.', 'info');
      return;
    }

    const prevSolved = new Set(state.solvedPyqIds || []);
    const newHardBonus = hardSolvedCount * 50;
    let chapterPyqBonus = 0;

    const nextChapters = state.chapters.map((c) => {
      if (c.id === chapterId && completedAll && !c.pyqCompleted) {
        chapterPyqBonus = 25;
        return { ...c, pyqCompleted: true };
      }
      return c;
    });

    solvedIds.forEach((id) => prevSolved.add(id));
    const totalEarned = newHardBonus + chapterPyqBonus;

    const draftState = {
      ...state,
      chapters: nextChapters,
      solvedPyqIds: Array.from(prevSolved),
      points: state.points + totalEarned,
    };
    const { updatedState, newlyUnlocked } = evaluateBadges(draftState);
    setState(updatedState);
    setFocusTestConfig(null);

    if (newlyUnlocked.length > 0) {
      setBadgeModal(newlyUnlocked[0]);
    } else if (totalEarned > 0) {
      showToast(
        `Focus Test complete! Earned +${totalEarned} coins${
          newHardBonus > 0 ? ` (includes +${newHardBonus} Hard bonus)` : ''
        }.`,
        'success'
      );
    } else {
      showToast('Focus Test submitted!', 'success');
    }
  };

  // Render Onboarding if first visit
  if (!state.onboarded) {
    return (
      <OnboardingView
        t={t}
        lang={lang}
        subjects={state.subjects}
        onChangeLanguage={(newLang) =>
          setState((prev) => ({ ...prev, profile: { ...prev.profile, language: newLang } }))
        }
        onComplete={(profileData) => {
          setState((prev) => ({
            ...prev,
            onboarded: true,
            profile: { ...prev.profile, ...profileData },
          }));
          const firstSub = profileData.selectedSubjects[0] || 'physics';
          setSelectedSubjectId(firstSub);
          showToast(`Welcome, ${profileData.name}! Your study space is ready.`, 'success');
        }}
      />
    );
  }

  const navItems = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'study', label: t.nav.study, icon: BookOpen },
    { id: 'planner', label: t.nav.planner, icon: Calendar },
    { id: 'progress', label: t.nav.progress, icon: BarChart3 },
    { id: 'rewards', label: t.nav.rewards, icon: Award },
    { id: 'profile', label: t.nav.profile, icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-slate-900 flex flex-col md:flex-row font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 bg-[#0B1E3D] text-white shrink-0 sticky top-0 h-screen">
        <div className="p-5 border-b border-white/10">
          <AppLogo />
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 m-3 rounded-2xl bg-white/10 border border-white/10">
          <div className="flex items-center justify-between text-xs text-blue-200 mb-1.5">
            <span>{t.home.dailyProgress}</span>
            <span className="font-semibold text-white">{dailyPercent}%</span>
          </div>
          <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${dailyPercent}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-300">
            <span className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              {streak} {t.home.streakLabel}
            </span>
            <span className="font-bold text-amber-300">{state.points} pts</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 md:hidden text-[#0B1E3D]">
            <AppLogo compact />
            <span className="font-extrabold text-sm tracking-tight">STUDY AND EARN</span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-sm text-slate-600">
            <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold text-xs">
              {state.profile.studentClass}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 text-xs">{state.profile.examGoal}</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Quick Switcher */}
            <div className="flex items-center gap-1 bg-slate-100 rounded-lg px-2 py-1">
              <Globe className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <select
                aria-label="Language"
                value={lang}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, language: e.target.value },
                  }))
                }
                className="bg-transparent text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="en">EN</option>
                <option value="hi">हिंदी</option>
                <option value="kn">ಕನ್ನಡ</option>
              </select>
            </div>

            {/* Points Pill */}
            <button
              type="button"
              onClick={() => setActiveTab('rewards')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold hover:bg-amber-100 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{state.points}</span>
            </button>
          </div>
        </header>

        {/* Active Screen */}
        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">
          {activeTab === 'home' && (
            <HomeScreen
              t={t}
              state={state}
              activeSubjects={activeSubjects}
              todayStats={todayStats}
              dailyGoal={dailyGoal}
              dailyPercent={dailyPercent}
              streak={streak}
              todayISO={todayISO}
              onChangeClass={(cls) =>
                setState((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, studentClass: cls },
                }))
              }
              onSelectSubject={openSubjectInStudy}
              onNavigate={setActiveTab}
              onToggleTask={handleToggleTask}
            />
          )}

          {activeTab === 'study' && (
            <StudyScreen
              t={t}
              state={state}
              activeSubjects={activeSubjects}
              selectedSubjectId={selectedSubjectId}
              selectedChapterId={selectedChapterId}
              activeSessionId={activeSessionId}
              todayStats={todayStats}
              dailyGoal={dailyGoal}
              timerDurationMin={timerDurationMin}
              secondsLeft={secondsLeft}
              timerStatus={timerStatus}
              onSelectSubject={(subId) => {
                setSelectedSubjectId(subId);
                const chaps = state.chapters.filter((c) => c.subjectId === subId);
                if (chaps.length > 0) {
                  setSelectedChapterId(chaps[0].id);
                  const sess = chaps[0].sessions.find((s) => !s.completed) || chaps[0].sessions[0];
                  if (sess) {
                    setActiveSessionId(sess.id);
                    setTimerDurationMin(sess.durationMin || 20);
                    setSecondsLeft((sess.durationMin || 20) * 60);
                    setTimerStatus('idle');
                  }
                } else {
                  setSelectedChapterId('');
                  setActiveSessionId('');
                }
              }}
              onSelectChapter={(chId) => {
                setSelectedChapterId(chId);
                const ch = state.chapters.find((c) => c.id === chId);
                if (ch && ch.sessions.length > 0) {
                  const sess = ch.sessions.find((s) => !s.completed) || ch.sessions[0];
                  setActiveSessionId(sess.id);
                  setTimerDurationMin(sess.durationMin || 20);
                  setSecondsLeft((sess.durationMin || 20) * 60);
                  setTimerStatus('idle');
                }
              }}
              onSelectSession={(sess) => {
                setActiveSessionId(sess.id);
                setTimerDurationMin(sess.durationMin || 20);
                setSecondsLeft((sess.durationMin || 20) * 60);
                setTimerStatus('idle');
              }}
              onSetDuration={(mins) => {
                setTimerDurationMin(mins);
                setSecondsLeft(mins * 60);
                setTimerStatus('idle');
              }}
              onTimerControl={(action) => {
                if (action === 'start' || action === 'resume') setTimerStatus('running');
                if (action === 'pause') setTimerStatus('paused');
                if (action === 'reset') {
                  setTimerStatus('idle');
                  setSecondsLeft(timerDurationMin * 60);
                }
              }}
              onCompleteSession={handleCompleteSession}
              onAddSessionToChapter={(chapterId, title, durationMin) => {
                const newSess = {
                  id: `sess-${Date.now()}`,
                  title,
                  durationMin,
                  completed: false,
                  completedAt: null,
                };
                setState((prev) => ({
                  ...prev,
                  chapters: prev.chapters.map((c) =>
                    c.id === chapterId ? { ...c, sessions: [...c.sessions, newSess] } : c
                  ),
                }));
                setActiveSessionId(newSess.id);
                showToast('Study session added to chapter.', 'success');
              }}
              onDeleteSession={(chapterId, sessionId) => {
                setState((prev) => ({
                  ...prev,
                  chapters: prev.chapters.map((c) =>
                    c.id === chapterId
                      ? { ...c, sessions: c.sessions.filter((s) => s.id !== sessionId) }
                      : c
                  ),
                }));
              }}
              onOpenChapterModal={() => setShowChapterModal(true)}
              onStartFocusTest={(config) => setFocusTestConfig(config)}
            />
          )}

          {activeTab === 'planner' && (
            <PlannerScreen
              t={t}
              state={state}
              todayISO={todayISO}
              onAddTask={(task) => {
                setState((prev) => ({
                  ...prev,
                  tasks: [{ ...task, id: `task-${Date.now()}`, completed: false }, ...prev.tasks],
                }));
                showToast('Task added to your study planner.', 'success');
              }}
              onUpdateTask={(updated) => {
                setState((prev) => ({
                  ...prev,
                  tasks: prev.tasks.map((tk) => (tk.id === updated.id ? updated : tk)),
                }));
                showToast('Task updated.', 'success');
              }}
              onDeleteTask={(taskId) => {
                setState((prev) => ({
                  ...prev,
                  tasks: prev.tasks.filter((tk) => tk.id !== taskId),
                }));
                showToast('Task deleted.', 'info');
              }}
              onToggleTask={handleToggleTask}
              onMissedPenalty={handleMissedStudyPenalty}
              onAddSubject={(subjectName) => {
                const id = subjectName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
                const newSub = {
                  id,
                  name: subjectName,
                  color: '#2563EB',
                  bg: 'bg-sky-50',
                  text: 'text-sky-700',
                  border: 'border-sky-200',
                  icon: 'Layers',
                };
                setState((prev) => ({
                  ...prev,
                  subjects: [...prev.subjects, newSub],
                  profile: {
                    ...prev.profile,
                    selectedSubjects: [...prev.profile.selectedSubjects, id],
                  },
                }));
                showToast(`Added subject: ${subjectName}`, 'success');
              }}
            />
          )}

          {activeTab === 'progress' && (
            <ProgressScreen
              t={t}
              state={state}
              activeSubjects={activeSubjects}
              todayStats={todayStats}
              dailyGoal={dailyGoal}
              dailyPercent={dailyPercent}
              streak={streak}
              completedChaptersCount={completedChaptersCount}
              weeklyChartData={weeklyChartData}
            />
          )}

          {activeTab === 'rewards' && (
            <RewardsScreen
              t={t}
              state={state}
              todayStats={todayStats}
              dailyGoal={dailyGoal}
              dailyPercent={dailyPercent}
              completedChaptersCount={completedChaptersCount}
              weeklySessionsTotal={weeklySessionsTotal}
              streak={streak}
              onAddPaymentMethod={(method) => {
                setState((prev) => ({
                  ...prev,
                  paymentMethods: [...(prev.paymentMethods || []), method],
                }));
                showToast(`Saved ${method.type === 'upi' ? 'UPI' : 'Bank'} payout method (Demo).`, 'success');
              }}
              onDeletePaymentMethod={(methodId) => {
                setState((prev) => ({
                  ...prev,
                  paymentMethods: (prev.paymentMethods || []).filter((m) => m.id !== methodId),
                }));
                showToast('Payment method removed.', 'info');
              }}
              onRequestWithdrawal={(record) => {
                setState((prev) => ({
                  ...prev,
                  points: Math.max(0, prev.points - record.pointsUsed),
                  withdrawals: [record, ...(prev.withdrawals || [])],
                }));
                showToast(`Demo withdrawal of ₹${record.amountInr.toFixed(2)} recorded!`, 'success');
              }}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileScreen
              t={t}
              state={state}
              onSaveProfile={(updatedProfile) => {
                setState((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, ...updatedProfile },
                }));
                showToast(t.profile.savedToast, 'success');
              }}
              onRequestReset={() => setShowResetModal(true)}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0B1E3D] text-white border-t border-white/10 grid grid-cols-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-2 px-1 text-[10px] font-medium transition-colors ${
                active ? 'text-blue-400 bg-white/10' : 'text-slate-300'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Split New Chapter Modal */}
      {showChapterModal && (
        <NewChapterModal
          t={t}
          subjects={activeSubjects}
          defaultSubjectId={selectedSubjectId}
          onClose={() => setShowChapterModal(false)}
          onCreate={(subjectId, title, sessionTitles) => {
            const newChapId = `chap-${Date.now()}`;
            const newChapter = {
              id: newChapId,
              subjectId,
              title,
              sessions: sessionTitles.map((st, idx) => ({
                id: `${newChapId}-s-${idx}`,
                title: st,
                durationMin: 20,
                completed: false,
                completedAt: null,
              })),
            };
            setState((prev) => ({
              ...prev,
              chapters: [...prev.chapters, newChapter],
            }));
            setSelectedSubjectId(subjectId);
            setSelectedChapterId(newChapId);
            if (newChapter.sessions[0]) {
              setActiveSessionId(newChapter.sessions[0].id);
            }
            setShowChapterModal(false);
            showToast(`Chapter "${title}" created with ${sessionTitles.length} sessions!`, 'success');
          }}
        />
      )}

      {/* Badge Unlocked Celebration Modal */}
      {badgeModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div
              className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${badgeModal.accent} text-white flex items-center justify-center shadow-lg mb-4`}
            >
              <BadgeIcon name={badgeModal.icon} className="w-8 h-8" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-2">
              New Badge Unlocked!
            </div>
            <h3 className="text-xl font-extrabold text-[#0B1E3D]">{badgeModal.title}</h3>
            <p className="text-sm text-slate-600 mt-1">{badgeModal.desc}</p>
            <div className="mt-4 py-2 px-4 rounded-xl bg-blue-50 text-blue-700 font-bold text-sm inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />+{badgeModal.bonusPoints} Bonus Points
            </div>
            <button
              type="button"
              onClick={() => setBadgeModal(null)}
              className="mt-6 w-full py-3 rounded-xl bg-[#0B1E3D] hover:bg-blue-900 text-white font-semibold text-sm transition-colors"
            >
              Awesome, Keep Studying!
            </button>
          </div>
        </div>
      )}

      {/* Focus Lock Anti-Distraction Test Modal */}
      {focusTestConfig && (
        <FocusLockTestModal
          config={focusTestConfig}
          onFinish={handleFinishFocusTest}
        />
      )}

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-red-600 mb-3">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <h3 className="font-bold text-lg text-slate-900">{t.profile.resetConfirmTitle}</h3>
            </div>
            <p className="text-sm text-slate-600 mb-6">{t.profile.resetConfirmDesc}</p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50"
              >
                {t.profile.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAppState();
                  setState(createInitialState());
                  setShowResetModal(false);
                  setActiveTab('home');
                  setTimerStatus('idle');
                }}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700"
              >
                {t.profile.confirmReset}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 right-4 z-50 max-w-sm bg-[#0B1E3D] text-white px-4 py-3 rounded-xl shadow-xl border border-white/10 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-white ml-1"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 6. ONBOARDING VIEW
// ============================================================================
function OnboardingView({ t, lang, subjects, onChangeLanguage, onComplete }) {
  const [name, setName] = useState('');
  const [studentClass, setStudentClass] = useState('Class 10');
  const [examGoal, setExamGoal] = useState('Class 10 / 12 Boards');
  const [selectedSubjects, setSelectedSubjects] = useState([
    'physics',
    'chemistry',
    'mathematics',
    'biology',
    'english',
  ]);
  const [dailyGoal, setDailyGoal] = useState(4);
  const [planId, setPlanId] = useState('trial-2');
  const [error, setError] = useState('');

  const toggleSubject = (id) => {
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t.onboarding.nameError);
      return;
    }
    if (selectedSubjects.length === 0) {
      setError(t.onboarding.subjectError);
      return;
    }
    setError('');
    onComplete({
      name: name.trim(),
      studentClass,
      examGoal,
      selectedSubjects,
      dailyGoal: Number(dailyGoal) || 4,
      language: lang,
      planId,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1E3D] via-[#102A54] to-[#1D4ED8] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="text-[#0B1E3D]">
            <AppLogo />
          </div>
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg px-2.5 py-1.5">
            <Globe className="w-4 h-4 text-blue-600" />
            <select
              aria-label="Preferred Language"
              value={lang}
              onChange={(e) => onChangeLanguage(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>
          </div>
        </div>

        <h1 className="text-2xl font-extrabold text-[#0B1E3D]">{t.onboarding.title}</h1>
        <p className="text-sm text-slate-600 mt-1 mb-6">{t.onboarding.subtitle}</p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {t.onboarding.nameLabel}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.onboarding.namePlaceholder}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {t.onboarding.classLabel}
              </label>
              <select
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {t.onboarding.examLabel}
              </label>
              <select
                value={examGoal}
                onChange={(e) => setExamGoal(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {EXAM_GOALS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t.onboarding.subjectsLabel}
            </label>
            <div className="flex flex-wrap gap-2">
              {subjects.map((sub) => {
                const active = selectedSubjects.includes(sub.id);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => toggleSubject(sub.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#0B1E3D] text-white border-[#0B1E3D] shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    <span>{sub.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-semibold text-slate-700">
                {t.onboarding.goalLabel}
              </label>
              <span className="text-sm font-bold text-blue-600">{dailyGoal} sessions/day</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>1 (Light)</span>
              <span>4 (Balanced)</span>
              <span>10 (Intensive)</span>
            </div>
          </div>

          {/* Subscription / Trial Plan Selector (Demo) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                <Crown className="w-4 h-4 text-amber-500" />
                <span>Choose Your Study Plan (Demo Preview)</span>
              </label>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                No real charge
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SUBSCRIPTION_PLANS.map((plan) => {
                const selected = planId === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setPlanId(plan.id)}
                    className={`text-left p-3 rounded-xl border transition-all ${
                      selected
                        ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-slate-50/60 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#0B1E3D]">{plan.name}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                        {plan.badge}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-blue-700 mt-0.5">{plan.priceLabel}</div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">{plan.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all"
            >
              {t.onboarding.startBtn}
            </button>
            <button
              type="button"
              onClick={() =>
                onComplete({
                  name: 'Aarav',
                  studentClass: 'Class 11',
                  examGoal: 'JEE',
                  selectedSubjects: ['physics', 'chemistry', 'mathematics', 'biology', 'english'],
                  dailyGoal: 4,
                  language: lang,
                })
              }
              className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors"
            >
              {t.onboarding.demoBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 7. HOME SCREEN
// ============================================================================
function HomeScreen({
  t,
  state,
  activeSubjects,
  todayStats,
  dailyGoal,
  dailyPercent,
  streak,
  todayISO,
  onChangeClass,
  onSelectSubject,
  onNavigate,
  onToggleTask,
}) {
  const todaysTasks = state.tasks.filter((tk) => tk.targetDate === todayISO);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-[#0B1E3D] via-[#133263] to-[#2563EB] text-white p-6 sm:p-7 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-blue-100 text-xs font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{t.tagline}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Hi, {state.profile.name}!
            </h1>
            <p className="text-blue-100 text-sm sm:text-base mt-1">{t.welcomeMsg}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-2 flex items-center gap-2">
              <span className="text-xs text-blue-200">{t.home.classLabel}:</span>
              <select
                aria-label="Select Class"
                value={state.profile.studentClass}
                onChange={(e) => onChangeClass(e.target.value)}
                className="bg-transparent text-white text-sm font-bold focus:outline-none cursor-pointer"
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c} className="text-slate-900">
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-2 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-bold">
                {streak} {t.home.streakLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Daily Progress Bar */}
        <div className="mt-6 bg-white/10 rounded-2xl p-4 border border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-2">
            <div className="flex items-center gap-2 font-semibold">
              <Target className="w-4 h-4 text-emerald-300" />
              <span>{t.home.todayTarget}:</span>
              <span className="text-emerald-300">
                {todayStats.sessions} / {dailyGoal} {t.home.sessionsLabel}
              </span>
            </div>
            <span className="font-bold text-white">{dailyPercent}%</span>
          </div>
          <div className="w-full h-3 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full transition-all duration-500"
              style={{ width: `${dailyPercent}%` }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('study')}
            className="px-5 py-2.5 rounded-xl bg-white text-[#0B1E3D] hover:bg-blue-50 font-bold text-sm flex items-center gap-2 shadow-sm transition-all"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{t.home.startStudying}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm flex items-center gap-2 transition-all"
          >
            <BarChart3 className="w-4 h-4" />
            <span>{t.home.myProgress}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('rewards')}
            className="px-4 py-2.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/30 text-amber-100 font-semibold text-sm flex items-center gap-2 transition-all"
          >
            <Award className="w-4 h-4 text-amber-300" />
            <span>{t.home.rewards}</span>
          </button>
        </div>
      </section>

      {/* Subject Cards */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-[#0B1E3D]">{t.home.yourSubjects}</h2>
          <button
            type="button"
            onClick={() => onNavigate('study')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <span>{t.home.startStudying}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeSubjects.map((sub) => {
            const subChapters = state.chapters.filter((c) => c.subjectId === sub.id);
            const allSessions = subChapters.flatMap((c) => c.sessions);
            const doneSessions = allSessions.filter((s) => s.completed).length;
            const pct = allSessions.length > 0 ? Math.round((doneSessions / allSessions.length) * 100) : 0;

            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => onSelectSubject(sub.id)}
                className="text-left bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-blue-400 hover:shadow-md transition-all group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-11 h-11 rounded-xl ${sub.bg} ${sub.text} flex items-center justify-center`}>
                    <SubjectIcon name={sub.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700">
                    {pct}%
                  </span>
                </div>
                <h3 className="mt-3 font-bold text-base text-[#0B1E3D] group-hover:text-blue-600 transition-colors">
                  {sub.name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {subChapters.length} {t.home.chaptersLabel} • {doneSessions}/{allSessions.length}{' '}
                  {t.home.sessionsLabel}
                </p>
                <div className="mt-3 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: sub.color }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Today's Planned Tasks */}
      <section className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-[#0B1E3D]">{t.home.todaysTasks}</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('planner')}
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            {t.nav.planner} →
          </button>
        </div>

        {todaysTasks.length === 0 ? (
          <div className="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <p className="text-sm text-slate-500 mb-3">{t.home.noTasksToday}</p>
            <button
              type="button"
              onClick={() => onNavigate('planner')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{t.home.addTaskCta}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {todaysTasks.map((task) => {
              const sub = state.subjects.find((s) => s.id === task.subjectId);
              return (
                <div
                  key={task.id}
                  className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-colors ${
                    task.completed
                      ? 'bg-emerald-50/50 border-emerald-200'
                      : 'bg-slate-50 border-slate-200/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    className="flex items-center gap-3 text-left flex-1 min-w-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-semibold truncate ${
                          task.completed ? 'line-through text-slate-400' : 'text-slate-800'
                        }`}
                      >
                        {task.title}
                      </div>
                      <div className="text-xs text-slate-500 flex items-center gap-2">
                        <span>{sub?.name || 'General'}</span>
                        <span>•</span>
                        <span>{task.targetMinutes} min</span>
                      </div>
                    </div>
                  </button>
                  <span className="text-xs font-bold text-amber-600 shrink-0">+15 coins</span>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================================
// 8. STUDY SESSION SCREEN
// ============================================================================
function StudyScreen({
  t,
  state,
  activeSubjects,
  selectedSubjectId,
  selectedChapterId,
  activeSessionId,
  todayStats,
  dailyGoal,
  timerDurationMin,
  secondsLeft,
  timerStatus,
  onSelectSubject,
  onSelectChapter,
  onSelectSession,
  onSetDuration,
  onTimerControl,
  onCompleteSession,
  onAddSessionToChapter,
  onDeleteSession,
  onOpenChapterModal,
  onStartFocusTest,
}) {
  const [newTopic, setNewTopic] = useState('');
  const [newTopicMins, setNewTopicMins] = useState(20);
  const [classFilter, setClassFilter] = useState(
    ['Class 9', 'Class 10', 'Class 11', 'Class 12'].includes(state.profile.studentClass)
      ? state.profile.studentClass
      : 'All'
  );
  const [pyqExamFilter, setPyqExamFilter] = useState('All');
  const [pyqYearFilter, setPyqYearFilter] = useState('All');
  const [pyqDiffFilter, setPyqDiffFilter] = useState('All');

  const subject =
    activeSubjects.find((s) => s.id === selectedSubjectId) || activeSubjects[0] || state.subjects[0];
  const subjectChapters = state.chapters.filter(
    (c) =>
      c.subjectId === subject?.id &&
      (classFilter === 'All' || !c.studentClass || c.studentClass === classFilter)
  );
  const filteredPyqs = useMemo(() => {
    return PYQ_QUESTION_BANK.filter((q) => {
      if (q.subjectId !== subject?.id) return false;
      if (pyqExamFilter !== 'All' && q.exam !== pyqExamFilter) return false;
      if (pyqYearFilter !== 'All' && String(q.year) !== String(pyqYearFilter)) return false;
      if (pyqDiffFilter !== 'All' && q.difficulty !== pyqDiffFilter) return false;
      return true;
    });
  }, [subject?.id, pyqExamFilter, pyqYearFilter, pyqDiffFilter]);
  const currentChapter =
    subjectChapters.find((c) => c.id === selectedChapterId) || subjectChapters[0] || null;
  const currentSession =
    currentChapter?.sessions.find((s) => s.id === activeSessionId) ||
    currentChapter?.sessions[0] ||
    null;

  const totalChapterSessions = currentChapter?.sessions.length || 0;
  const completedChapterSessions =
    currentChapter?.sessions.filter((s) => s.completed).length || 0;
  const chapterPct =
    totalChapterSessions > 0
      ? Math.round((completedChapterSessions / totalChapterSessions) * 100)
      : 0;

  const timerProgressPct =
    timerDurationMin > 0
      ? Math.min(100, Math.round(((timerDurationMin * 60 - secondsLeft) / (timerDurationMin * 60)) * 100))
      : 0;

  const handleNextSession = () => {
    if (!currentChapter || currentChapter.sessions.length === 0) return;
    const idx = currentChapter.sessions.findIndex((s) => s.id === currentSession?.id);
    const nextIncomplete = currentChapter.sessions.find((s, i) => i > idx && !s.completed);
    const fallbackNext =
      currentChapter.sessions[(idx + 1) % currentChapter.sessions.length];
    const target = nextIncomplete || fallbackNext;
    if (target) onSelectSession(target);
  };

  const handleAddTopic = (e) => {
    e.preventDefault();
    if (!newTopic.trim() || !currentChapter) return;
    onAddSessionToChapter(currentChapter.id, newTopic.trim(), Number(newTopicMins) || 20);
    setNewTopic('');
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0B1E3D]">{t.study.title}</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.study.todayTarget}:{' '}
            <strong className="text-blue-700">
              {todayStats.sessions} / {dailyGoal}
            </strong>{' '}
            {t.home.sessionsLabel} • {t.study.sessionPointsNote}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenChapterModal}
          className="px-4 py-2.5 rounded-xl bg-[#0B1E3D] hover:bg-blue-900 text-white text-xs font-bold inline-flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{t.study.addChapterBtn}</span>
        </button>
      </div>

      {/* NCERT Class Filter (Classes 9, 10, 11, 12) */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-3 rounded-2xl border border-slate-200/80">
        <span className="text-xs font-bold text-slate-600 px-1">NCERT Class:</span>
        {['All', 'Class 9', 'Class 10', 'Class 11', 'Class 12'].map((cls) => (
          <button
            key={cls}
            type="button"
            onClick={() => setClassFilter(cls)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              classFilter === cls
                ? 'bg-[#0B1E3D] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cls === 'All' ? 'All (9–12)' : cls}
          </button>
        ))}
        <span className="ml-auto text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
          {subjectChapters.length} NCERT chapters
        </span>
      </div>

      {/* Subject Pills */}
      <div className="flex flex-wrap gap-2">
        {activeSubjects.map((sub) => {
          const isSelected = sub.id === subject?.id;
          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => onSelectSubject(sub.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
              }`}
            >
              <SubjectIcon name={sub.icon} className="w-3.5 h-3.5" />
              <span>{sub.name}</span>
            </button>
          );
        })}
      </div>

      {/* Chapter Selector */}
      {subjectChapters.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-slate-300">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-800">No chapters in {subject?.name} yet</h3>
          <p className="text-sm text-slate-500 mt-1 mb-4">
            Break a chapter into small, focused study sessions to start earning points.
          </p>
          <button
            type="button"
            onClick={onOpenChapterModal}
            className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
          >
            {t.study.addChapterBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Active Timer & Session Controls */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
              {/* Chapter Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {subject?.name}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <select
                      aria-label="Select Chapter"
                      value={currentChapter?.id || ''}
                      onChange={(e) => onSelectChapter(e.target.value)}
                      className="text-lg font-extrabold text-[#0B1E3D] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {subjectChapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {ch.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">{t.study.chapterProgress}</div>
                  <div className="text-sm font-extrabold text-emerald-600">
                    {completedChapterSessions}/{totalChapterSessions} ({chapterPct}%)
                  </div>
                </div>
              </div>

              {/* Active Session Banner */}
              {currentSession && (
                <div className="mt-4 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-blue-700">Active Topic</span>
                    {currentSession.completed && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t.study.completed}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-[#0B1E3D] mt-1">{currentSession.title}</h2>
                </div>
              )}

              {/* Timer Display */}
              <div className="mt-6 text-center">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span>{t.study.timerTitle}</span>
                </div>

                <div className="text-5xl sm:text-6xl font-black tracking-tight text-[#0B1E3D] tabular-nums">
                  {formatTimeMMSS(secondsLeft)}
                </div>

                {/* Timer Progress Bar */}
                <div className="mt-4 max-w-md mx-auto">
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-300"
                      style={{ width: `${timerProgressPct}%` }}
                    />
                  </div>
                </div>

                {/* Preset Durations */}
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {[10, 15, 20, 25, 30, 45].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onSetDuration(m)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        timerDurationMin === m
                          ? 'bg-[#0B1E3D] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {m} {t.study.min}
                    </button>
                  ))}
                </div>

                {/* Start / Pause / Resume / Reset */}
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {timerStatus === 'idle' && (
                    <button
                      type="button"
                      onClick={() => onTimerControl('start')}
                      className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center gap-2 shadow-md shadow-blue-600/25"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{t.study.start}</span>
                    </button>
                  )}
                  {timerStatus === 'running' && (
                    <button
                      type="button"
                      onClick={() => onTimerControl('pause')}
                      className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm flex items-center gap-2 shadow-md"
                    >
                      <Pause className="w-4 h-4 fill-current" />
                      <span>{t.study.pause}</span>
                    </button>
                  )}
                  {timerStatus === 'paused' && (
                    <button
                      type="button"
                      onClick={() => onTimerControl('resume')}
                      className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center gap-2 shadow-md"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{t.study.resume}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onTimerControl('reset')}
                    className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.study.reset}</span>
                  </button>
                </div>
              </div>

              {/* Mark Completed & Next Session */}
              {currentSession && (
                <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    disabled={currentSession.completed}
                    onClick={() => onCompleteSession(currentChapter.id, currentSession.id)}
                    className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                      currentSession.completed
                        ? 'bg-emerald-100 text-emerald-700 cursor-not-allowed'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {currentSession.completed ? t.study.completed : t.study.markComplete}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSession}
                    className="py-3 px-5 rounded-xl bg-[#0B1E3D] hover:bg-blue-950 text-white font-bold text-sm flex items-center justify-center gap-2"
                  >
                    <span>{t.study.nextSession}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Small Study Sessions List */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm h-full flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-base text-[#0B1E3D]">{t.study.sessionList}</h3>
                <span className="text-xs font-semibold text-slate-500">
                  {completedChapterSessions}/{totalChapterSessions}
                </span>
              </div>

              {/* Chapter Progress Bar */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${chapterPct}%` }}
                />
              </div>

              <div className="space-y-2 flex-1 overflow-y-auto max-h-96 pr-1">
                {currentChapter.sessions.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-6">{t.study.noSessions}</p>
                ) : (
                  currentChapter.sessions.map((sess, idx) => {
                    const isActive = sess.id === currentSession?.id;
                    return (
                      <div
                        key={sess.id}
                        className={`flex items-center gap-2 p-3 rounded-xl border transition-all ${
                          isActive
                            ? 'bg-blue-50 border-blue-400 shadow-sm'
                            : sess.completed
                            ? 'bg-emerald-50/40 border-emerald-200/80'
                            : 'bg-slate-50 border-slate-200/70 hover:bg-slate-100/70'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectSession(sess)}
                          className="flex items-center gap-3 flex-1 text-left min-w-0"
                        >
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              sess.completed
                                ? 'bg-emerald-500 text-white'
                                : isActive
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {sess.completed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                          </div>
                          <div className="min-w-0">
                            <div
                              className={`text-sm font-semibold truncate ${
                                sess.completed ? 'line-through text-slate-500' : 'text-slate-800'
                              }`}
                            >
                              {sess.title}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {sess.durationMin} {t.study.min}
                            </div>
                          </div>
                        </button>
                        {!sess.completed && currentChapter.sessions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onDeleteSession(currentChapter.id, sess.id)}
                            aria-label="Delete session"
                            className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Add small session inline */}
              <form onSubmit={handleAddTopic} className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                <input
                  type="text"
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  placeholder={t.study.addSessionPlaceholder}
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  min="5"
                  max="120"
                  value={newTopicMins}
                  onChange={(e) => setNewTopicMins(e.target.value)}
                  aria-label="Duration minutes"
                  className="w-16 px-2 py-2 rounded-xl border border-slate-200 text-xs text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shrink-0"
                >
                  {t.study.addSessionBtn}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 15-Year PYQ Archive (JEE, NEET, KCET, Boards & Extra Hard Questions) + Focus Lock Test */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-extrabold text-[#0B1E3D]">
                15-Year PYQ & Extra Hard Question Bank (2011–2025)
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Complete chapter PYQs for <strong className="text-emerald-700">+25 coins</strong> • Solve any{' '}
              <strong className="text-amber-700">Hard question for +50 extra coins</strong> • Abandoning Focus Lock early deducts{' '}
              <strong className="text-red-600">-10 coins</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const pool =
                filteredPyqs.length > 0
                  ? filteredPyqs
                  : PYQ_QUESTION_BANK.filter((q) => q.subjectId === subject?.id);
              onStartFocusTest({
                chapterId: currentChapter?.id || '',
                chapterTitle: currentChapter?.title || subject?.name || 'PYQ Practice',
                subjectName: subject?.name || 'Subject',
                questions: pool.length > 0 ? pool : PYQ_QUESTION_BANK.slice(0, 3),
              });
            }}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0B1E3D] to-blue-700 hover:from-blue-900 hover:to-blue-800 text-white text-xs font-bold inline-flex items-center gap-2 shadow-md self-start md:self-auto"
          >
            <Lock className="w-4 h-4" />
            <span>Launch Focus Lock PYQ Test</span>
          </button>
        </div>

        {/* PYQ Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'JEE', 'NEET', 'KCET', 'Boards', 'Extra'].map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setPyqExamFilter(ex)}
                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                  pyqExamFilter === ex
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {ex}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by Year"
            value={pyqYearFilter}
            onChange={(e) => setPyqYearFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-white text-slate-700"
          >
            <option value="All">All Years (2011–2025)</option>
            {PYQ_YEARS.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Difficulty"
            value={pyqDiffFilter}
            onChange={(e) => setPyqDiffFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-white text-slate-700"
          >
            <option value="All">All Difficulties</option>
            <option value="Standard">Standard</option>
            <option value="Hard">Hard (+50 Coins)</option>
          </select>
        </div>

        {/* Question Preview List */}
        {filteredPyqs.length === 0 ? (
          <div className="p-5 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-500">
            No sample questions match this exact year/exam filter yet. Select <strong>All Years</strong> or click <strong>Launch Focus Lock PYQ Test</strong> to practice all {subject?.name} PYQs.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredPyqs.map((q) => {
              const solved = (state.solvedPyqIds || []).includes(q.id);
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                    solved ? 'bg-emerald-50/40 border-emerald-200' : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#0B1E3D] text-white text-[10px] font-bold">
                        {q.exam} {q.year}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          q.difficulty === 'Hard'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {q.difficulty === 'Hard' ? 'Hard • +50 Coins' : 'Standard'}
                      </span>
                      {solved && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                          Solved
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-slate-800 leading-relaxed">{q.question}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onStartFocusTest({
                        chapterId: currentChapter?.id || '',
                        chapterTitle: currentChapter?.title || q.topic,
                        subjectName: subject?.name || 'Subject',
                        questions: [q],
                      })
                    }
                    className="self-start px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Solve in Focus Lock</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================================
// 8B. FOCUS LOCK ANTI-DISTRACTION TEST MODAL (ONLY START & END TEST)
// ============================================================================
function FocusLockTestModal({ config, onFinish }) {
  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [answers, setAnswers] = useState({});
  const [distractionCount, setDistractionCount] = useState(0);

  const questions = config.questions || [];
  const currentQ = questions[currentIdx];

  useEffect(() => {
    if (!started) return;
    const handleVisibility = () => {
      if (document.hidden) {
        setDistractionCount((c) => c + 1);
      }
    };
    const handleBlur = () => {
      setDistractionCount((c) => c + 1);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', handleBlur);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', handleBlur);
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      } catch {
        // Ignore fullscreen exit errors
      }
    };
  }, [started]);

  const handleStartTest = () => {
    setStarted(true);
    try {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {
      // Browser preview may block fullscreen API
    }
  };

  const handleCheckAnswer = () => {
    if (selectedOpt === null || !currentQ) return;
    const isCorrect = selectedOpt === currentQ.answerIndex;
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: { selected: selectedOpt, isCorrect, difficulty: currentQ.difficulty },
    }));
  };

  const handleEndTest = () => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // Ignore
    }
    const solvedEntries = Object.entries(answers).filter(([, val]) => val.isCorrect);
    const solvedIds = solvedEntries.map(([id]) => id);
    const hardSolvedCount = solvedEntries.filter(([, val]) => val.difficulty === 'Hard').length;
    const completedAll = questions.length > 0 && solvedIds.length === questions.length;
    const abandoned = started && Object.keys(answers).length === 0;

    onFinish({
      chapterId: config.chapterId,
      solvedIds,
      hardSolvedCount,
      completedAll,
      abandoned,
    });
  };

  const currentAnswer = currentQ ? answers[currentQ.id] : null;

  return (
    <div className="fixed inset-0 z-50 bg-[#07142B] text-white flex items-center justify-center p-4 overflow-y-auto">
      <div className="max-w-2xl w-full bg-[#0F2749] border border-blue-400/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-300">
                Focus Lock Test Mode
              </div>
              <h3 className="text-base sm:text-lg font-extrabold">{config.chapterTitle}</h3>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-amber-300">
            {questions.length} Question{questions.length > 1 ? 's' : ''}
          </span>
        </div>

        {distractionCount > 0 && (
          <div className="p-3 rounded-xl bg-red-500/20 border border-red-400/50 text-red-100 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-300 shrink-0" />
            <span>
              Distraction Alert ({distractionCount}): Please do not switch tabs or apps until you solve the test!
            </span>
          </div>
        )}

        {!started ? (
          <div className="space-y-4 py-2">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-sm text-blue-100 space-y-2">
              <p className="font-bold text-white">Focus Lock Rules:</p>
              <p className="text-xs leading-relaxed">
                • Stay on this screen until you solve the questions—switching tabs or other apps triggers a distraction alert (browser previews cannot block OS-level app switching).
              </p>
              <p className="text-xs leading-relaxed">
                • Complete chapter PYQs for <strong>+25 coins</strong> and solve Hard questions for <strong>+50 extra coins</strong>.
              </p>
              <p className="text-xs leading-relaxed text-amber-200">
                • Clicking <strong>End Test</strong> after starting without solving deducts <strong>-10 coins</strong>.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleStartTest}
                className="py-3.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-lg"
              >
                Start Test
              </button>
              <button
                type="button"
                onClick={handleEndTest}
                className="py-3.5 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm"
              >
                End Test
              </button>
            </div>
          </div>
        ) : (
          currentQ && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-blue-200">
                <span>
                  Question {currentIdx + 1} of {questions.length} • {currentQ.exam} {currentQ.year}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-bold ${
                    currentQ.difficulty === 'Hard'
                      ? 'bg-amber-400/20 text-amber-300'
                      : 'bg-blue-400/20 text-blue-200'
                  }`}
                >
                  {currentQ.difficulty === 'Hard' ? 'Hard (+50 Coins)' : 'Standard'}
                </span>
              </div>

              <p className="text-base font-bold text-white leading-relaxed">{currentQ.question}</p>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isPicked = selectedOpt === idx;
                  const isLockedAns = Boolean(currentAnswer);
                  const isCorrectOpt = idx === currentQ.answerIndex;
                  let style = 'bg-white/5 border-white/15 hover:bg-white/10 text-white';
                  if (isLockedAns && isCorrectOpt) {
                    style = 'bg-emerald-500/25 border-emerald-400 text-emerald-100';
                  } else if (isLockedAns && isPicked && !isCorrectOpt) {
                    style = 'bg-red-500/25 border-red-400 text-red-100';
                  } else if (isPicked) {
                    style = 'bg-blue-600 border-blue-400 text-white';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isLockedAns}
                      onClick={() => setSelectedOpt(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${style}`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  );
                })}
              </div>

              {currentAnswer && (
                <div
                  className={`p-3.5 rounded-xl text-xs ${
                    currentAnswer.isCorrect
                      ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-100'
                      : 'bg-red-500/20 border border-red-400/40 text-red-100'
                  }`}
                >
                  <strong>{currentAnswer.isCorrect ? 'Correct!' : 'Incorrect.'}</strong>{' '}
                  {currentQ.explanation}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <div className="flex gap-2">
                  {!currentAnswer ? (
                    <button
                      type="button"
                      disabled={selectedOpt === null}
                      onClick={handleCheckAnswer}
                      className="px-5 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 disabled:opacity-40 text-white font-bold text-sm"
                    >
                      Submit Answer
                    </button>
                  ) : currentIdx < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentIdx((i) => i + 1);
                        setSelectedOpt(null);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm"
                    >
                      Next Question →
                    </button>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={handleEndTest}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm"
                >
                  End Test
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 9. NEW CHAPTER MODAL
// ============================================================================
function NewChapterModal({ t, subjects, defaultSubjectId, onClose, onCreate }) {
  const [subjectId, setSubjectId] = useState(defaultSubjectId || subjects[0]?.id || 'physics');
  const [title, setTitle] = useState('');
  const [sessionsText, setSessionsText] = useState(
    'Introduction and key concepts\nImportant formulas & definitions\nSolved examples\nPractice questions'
  );
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a chapter name.');
      return;
    }
    const lines = sessionsText
      .split('\n')
      .map((l) => l.replace(/^\d+[\).\s-]+/, '').trim())
      .filter(Boolean);
    if (lines.length === 0) {
      setError('Please add at least one study session.');
      return;
    }
    onCreate(subjectId, title.trim(), lines);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-extrabold text-[#0B1E3D]">{t.study.modalTitle}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-3 p-2.5 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.study.selectSubject}
            </label>
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.study.chapterNameLabel}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.study.chapterNamePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.study.sessionsInputLabel}
            </label>
            <textarea
              rows={5}
              value={sessionsText}
              onChange={(e) => setSessionsText(e.target.value)}
              placeholder={t.study.sessionsInputPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              {t.planner.cancel}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold"
            >
              {t.study.createChapterBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 10. STUDY PLANNER SCREEN
// ============================================================================
function PlannerScreen({
  t,
  state,
  todayISO,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onToggleTask,
  onMissedPenalty,
  onAddSubject,
}) {
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState(state.subjects[0]?.id || 'physics');
  const [chapter, setChapter] = useState('');
  const [targetMinutes, setTargetMinutes] = useState(30);
  const [targetDate, setTargetDate] = useState(todayISO);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');

  const [filter, setFilter] = useState('all'); // 'all' | 'today' | 'upcoming' | 'completed'
  const [newSubjectName, setNewSubjectName] = useState('');
  const [showAddSub, setShowAddSub] = useState(false);

  const resetForm = () => {
    setTitle('');
    setChapter('');
    setTargetMinutes(30);
    setTargetDate(todayISO);
    setEditingId(null);
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError('Please enter a study task description.');
      return;
    }
    const mins = Number(targetMinutes);
    if (!mins || mins < 5) {
      setFormError('Target time must be at least 5 minutes.');
      return;
    }
    if (!targetDate) {
      setFormError('Please select a target date.');
      return;
    }
    setFormError('');

    if (editingId) {
      const existing = state.tasks.find((tk) => tk.id === editingId);
      onUpdateTask({
        ...existing,
        title: title.trim(),
        subjectId,
        chapter: chapter.trim(),
        targetMinutes: mins,
        targetDate,
      });
    } else {
      onAddTask({
        title: title.trim(),
        subjectId,
        chapter: chapter.trim(),
        targetMinutes: mins,
        targetDate,
      });
    }
    resetForm();
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setSubjectId(task.subjectId);
    setChapter(task.chapter || '');
    setTargetMinutes(task.targetMinutes || 30);
    setTargetDate(task.targetDate || todayISO);
    setFormError('');
  };

  const filteredTasks = useMemo(() => {
    return state.tasks
      .filter((tk) => {
        if (filter === 'today') return tk.targetDate === todayISO;
        if (filter === 'upcoming') return tk.targetDate > todayISO && !tk.completed;
        if (filter === 'completed') return tk.completed;
        return true;
      })
      .sort((a, b) => a.targetDate.localeCompare(b.targetDate));
  }, [state.tasks, filter, todayISO]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0B1E3D]">{t.planner.title}</h1>
          <p className="text-sm text-slate-500">{t.planner.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => onMissedPenalty(null, 'Missed scheduled study block: -10 coins deducted.')}
            className="px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 hover:bg-red-100 text-xs font-bold text-red-700 inline-flex items-center gap-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Log Missed Study (-10 Coins)</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAddSub((prev) => !prev)}
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-xs font-bold text-[#0B1E3D] inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-blue-600" />
            <span>{t.planner.addSubjectBtn}</span>
          </button>
        </div>
      </div>

      {/* Add Custom Subject Inline Drawer */}
      {showAddSub && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newSubjectName.trim()) return;
            onAddSubject(newSubjectName.trim());
            setNewSubjectName('');
            setShowAddSub(false);
          }}
          className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-2.5"
        >
          <input
            type="text"
            value={newSubjectName}
            onChange={(e) => setNewSubjectName(e.target.value)}
            placeholder={t.planner.newSubjectPlaceholder}
            className="flex-1 px-3.5 py-2 rounded-xl border border-blue-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold"
          >
            Add Subject
          </button>
        </form>
      )}

      {/* Task Form */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-base font-bold text-[#0B1E3D] mb-4">
          {editingId ? t.planner.editTaskTitle : t.planner.addTaskTitle}
        </h2>

        {formError && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.planner.taskNameLabel}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.planner.taskNamePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="lg:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.planner.chapterLabel}
            </label>
            <input
              type="text"
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              placeholder={t.planner.chapterPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.planner.subjectLabel}
            </label>
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {state.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.planner.dateLabel}
            </label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.planner.targetMinLabel}
            </label>
            <input
              type="number"
              min="5"
              max="300"
              value={targetMinutes}
              onChange={(e) => setTargetMinutes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-6 flex items-center gap-2.5 pt-1">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{editingId ? t.planner.updateTask : t.planner.saveTask}</span>
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold"
              >
                {t.planner.cancel}
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Filter Tabs & Task List */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <div className="flex flex-wrap gap-2 mb-5">
          {[
            { id: 'all', label: t.planner.filterAll },
            { id: 'today', label: t.planner.filterToday },
            { id: 'upcoming', label: t.planner.filterUpcoming },
            { id: 'completed', label: t.planner.filterCompleted },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                filter === tab.id
                  ? 'bg-[#0B1E3D] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredTasks.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2.5" />
            <h3 className="font-bold text-slate-700">{t.planner.emptyTitle}</h3>
            <p className="text-xs text-slate-500 mt-1">{t.planner.emptyDesc}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => {
              const sub = state.subjects.find((s) => s.id === task.subjectId);
              return (
                <div
                  key={task.id}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border transition-all ${
                    task.completed
                      ? 'bg-emerald-50/40 border-emerald-200'
                      : 'bg-slate-50/70 border-slate-200/80 hover:border-blue-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    className="flex items-start gap-3 text-left flex-1 min-w-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-bold ${
                          task.completed ? 'line-through text-slate-400' : 'text-[#0B1E3D]'
                        }`}
                      >
                        {task.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
                        <span
                          className={`px-2 py-0.5 rounded-md font-semibold ${
                            sub?.bg || 'bg-blue-50'
                          } ${sub?.text || 'text-blue-700'}`}
                        >
                          {sub?.name || 'General'}
                        </span>
                        {task.chapter && <span>• {task.chapter}</span>}
                        <span>• {task.targetMinutes} min</span>
                        <span>
                          • {t.planner.dueLabel}: {task.targetDate}
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 self-end sm:self-center">
                    {!task.completed && task.targetDate < todayISO && !task.penalized && (
                      <button
                        type="button"
                        onClick={() =>
                          onMissedPenalty(task.id, `Missed "${task.title}": -10 coins deducted.`)
                        }
                        className="px-2.5 py-1 rounded-lg bg-red-100 text-red-700 text-[11px] font-bold hover:bg-red-200"
                      >
                        Missed (-10)
                      </button>
                    )}
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                      +15 coins
                    </span>
                    <button
                      type="button"
                      onClick={() => startEdit(task)}
                      aria-label="Edit task"
                      className="p-2 rounded-lg text-slate-500 hover:bg-white hover:text-blue-600 border border-transparent hover:border-slate-200"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      aria-label="Delete task"
                      className="p-2 rounded-lg text-slate-500 hover:bg-white hover:text-red-600 border border-transparent hover:border-slate-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 11. MY PROGRESS SCREEN
// ============================================================================
function ProgressScreen({
  t,
  state,
  activeSubjects,
  todayStats,
  dailyGoal,
  dailyPercent,
  streak,
  completedChaptersCount,
  weeklyChartData,
}) {
  const completedTasks = state.tasks.filter((tk) => tk.completed);
  const pendingTasks = state.tasks.filter((tk) => !tk.completed);

  const totalHrs = (state.totalMinutes / 60).toFixed(1);

  const subjectChartData = activeSubjects.map((sub) => {
    const chaps = state.chapters.filter((c) => c.subjectId === sub.id);
    const sessions = chaps.flatMap((c) => c.sessions);
    const done = sessions.filter((s) => s.completed).length;
    const pct = sessions.length > 0 ? Math.round((done / sessions.length) * 100) : 0;
    return {
      name: sub.name,
      completed: done,
      total: sessions.length,
      percent: pct,
      color: sub.color,
    };
  });

  const kpis = [
    {
      label: t.progress.totalSessions,
      value: state.totalSessionsCompleted,
      icon: CheckCircle2,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      label: t.progress.totalChapters,
      value: completedChaptersCount,
      icon: BookOpen,
      color: 'text-indigo-600 bg-indigo-50',
    },
    {
      label: t.progress.totalTime,
      value: state.totalMinutes >= 60 ? `${totalHrs} ${t.progress.hrs}` : `${state.totalMinutes} ${t.progress.mins}`,
      icon: Clock,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      label: t.progress.studyStreak,
      value: `${streak} ${t.progress.days}`,
      icon: Flame,
      color: 'text-amber-600 bg-amber-50',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1E3D]">{t.progress.title}</h1>
        <p className="text-sm text-slate-500">{t.progress.subtitle}</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm"
            >
              <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-extrabold text-[#0B1E3D]">{item.value}</div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">{item.label}</div>
            </div>
          );
        })}
      </div>

      {/* Daily Progress Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-bold text-[#0B1E3D]">{t.progress.dailyProgress}</span>
          <span className="font-bold text-blue-600">
            {todayStats.sessions} / {dailyGoal} ({dailyPercent}%)
          </span>
        </div>
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${dailyPercent}%` }}
          />
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Sessions Chart */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <h2 className="text-base font-bold text-[#0B1E3D] mb-4">{t.progress.weeklyProgress}</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="sessions" name="Sessions" fill="#2563EB" radius={[8, 8, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject-wise Progress Chart */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
          <h2 className="text-base font-bold text-[#0B1E3D] mb-4">{t.progress.subjectProgress}</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={subjectChartData}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis dataKey="name" type="category" width={85} tick={{ fontSize: 12, fill: '#334155' }} />
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Completion']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="percent" radius={[0, 8, 8, 0]} barSize={20}>
                  {subjectChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Completed vs Pending Tasks */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-base font-bold text-[#0B1E3D]">{t.progress.tasksSummary}</h2>
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
              {t.progress.completedTasks}: {completedTasks.length}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">
              {t.progress.pendingTasks}: {pendingTasks.length}
            </span>
          </div>
        </div>

        {state.tasks.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-6 bg-slate-50 rounded-xl">
            {t.progress.noTasksYet}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-2">
                {t.progress.pendingTasks} ({pendingTasks.length})
              </h3>
              {pendingTasks.length === 0 ? (
                <p className="text-xs text-slate-500">All planned tasks completed!</p>
              ) : (
                <ul className="space-y-1.5">
                  {pendingTasks.slice(0, 6).map((tk) => (
                    <li key={tk.id} className="text-xs text-slate-700 flex items-center gap-2">
                      <Circle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="truncate">{tk.title}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
                {t.progress.completedTasks} ({completedTasks.length})
              </h3>
              {completedTasks.length === 0 ? (
                <p className="text-xs text-slate-500">Complete tasks in Planner to see them here.</p>
              ) : (
                <ul className="space-y-1.5">
                  {completedTasks.slice(0, 6).map((tk) => (
                    <li key={tk.id} className="text-xs text-slate-600 line-through flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{tk.title}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 12. REWARDS SCREEN
// ============================================================================
function RewardsScreen({
  t,
  state,
  todayStats,
  dailyGoal,
  dailyPercent,
  completedChaptersCount,
  weeklySessionsTotal,
  streak,
  onAddPaymentMethod,
  onDeletePaymentMethod,
  onRequestWithdrawal,
}) {
  const POINTS_PER_RUPEE = 10;
  const MIN_WITHDRAW_POINTS = 100;

  const paymentMethods = state.paymentMethods || [];
  const withdrawals = state.withdrawals || [];
  const walletBalanceInr = state.points / POINTS_PER_RUPEE;
  const totalWithdrawnInr = withdrawals.reduce((sum, w) => sum + (w.amountInr || 0), 0);

  const [methodType, setMethodType] = useState('upi');
  const [holderName, setHolderName] = useState('');
  const [upiId, setUpiId] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [guardianApproved, setGuardianApproved] = useState(false);
  const [methodError, setMethodError] = useState('');

  const [payoutTab, setPayoutTab] = useState('cash'); // 'cash' | 'voucher'
  const [selectedMethodId, setSelectedMethodId] = useState(paymentMethods[0]?.id || '');
  const [redeemPoints, setRedeemPoints] = useState('100');
  const [withdrawError, setWithdrawError] = useState('');

  const handleRedeemVoucher = (voucher) => {
    if (state.points < voucher.coins) {
      setWithdrawError(`Need ${voucher.coins} coins for this voucher (you have ${state.points} coins).`);
      return;
    }
    setWithdrawError('');
    const code = `${voucher.prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
    onRequestWithdrawal({
      id: `wd-${Date.now()}`,
      date: getTodayISO(),
      pointsUsed: voucher.coins,
      amountInr: voucher.amountInr,
      methodLabel: 'Voucher',
      methodDetail: `${voucher.title} (${code})`,
      holderName: state.profile.name || 'Student',
      status: 'Demo Voucher Issued',
    });
  };

  useEffect(() => {
    if (paymentMethods.length > 0 && !paymentMethods.some((m) => m.id === selectedMethodId)) {
      setSelectedMethodId(paymentMethods[0].id);
    } else if (paymentMethods.length === 0 && selectedMethodId) {
      setSelectedMethodId('');
    }
  }, [paymentMethods, selectedMethodId]);

  const handleSaveMethod = (e) => {
    e.preventDefault();
    if (!holderName.trim()) {
      setMethodError('Please enter the account or UPI holder name.');
      return;
    }
    if (!guardianApproved) {
      setMethodError('Please confirm parent/guardian permission for student payouts.');
      return;
    }
    if (methodType === 'upi') {
      const cleanedUpi = upiId.trim();
      if (!/^[\w.-]+@[\w.-]+$/.test(cleanedUpi)) {
        setMethodError('Enter a valid UPI ID (for example, name@upi).');
        return;
      }
      const newMethod = {
        id: `pm-${Date.now()}`,
        type: 'upi',
        holderName: holderName.trim(),
        label: 'UPI ID',
        detail: cleanedUpi,
      };
      onAddPaymentMethod(newMethod);
      setSelectedMethodId(newMethod.id);
      setUpiId('');
    } else {
      const cleanedAcc = accountNumber.replace(/\s+/g, '');
      const cleanedIfsc = ifscCode.trim().toUpperCase();
      if (!/^\d{9,18}$/.test(cleanedAcc)) {
        setMethodError('Enter a valid 9 to 18 digit account number.');
        return;
      }
      if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(cleanedIfsc)) {
        setMethodError('Enter a valid 11-character IFSC code (e.g., SBIN0001234).');
        return;
      }
      const masked = `•••• ${cleanedAcc.slice(-4)} (${cleanedIfsc})`;
      const newMethod = {
        id: `pm-${Date.now()}`,
        type: 'bank',
        holderName: holderName.trim(),
        label: 'Bank Transfer',
        detail: masked,
      };
      onAddPaymentMethod(newMethod);
      setSelectedMethodId(newMethod.id);
      setAccountNumber('');
      setIfscCode('');
    }
    setHolderName('');
    setGuardianApproved(false);
    setMethodError('');
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    const pts = Math.floor(Number(redeemPoints));
    if (!selectedMethodId) {
      setWithdrawError('Add and select a payout method first.');
      return;
    }
    if (!pts || pts < MIN_WITHDRAW_POINTS) {
      setWithdrawError(`Minimum withdrawal is ${MIN_WITHDRAW_POINTS} points (₹${MIN_WITHDRAW_POINTS / POINTS_PER_RUPEE}).`);
      return;
    }
    if (pts > state.points) {
      setWithdrawError(`You currently have ${state.points} points available.`);
      return;
    }
    const chosen = paymentMethods.find((m) => m.id === selectedMethodId);
    if (!chosen) {
      setWithdrawError('Selected payout method was not found.');
      return;
    }
    setWithdrawError('');
    onRequestWithdrawal({
      id: `wd-${Date.now()}`,
      date: getTodayISO(),
      pointsUsed: pts,
      amountInr: pts / POINTS_PER_RUPEE,
      methodLabel: chosen.label,
      methodDetail: chosen.detail,
      holderName: chosen.holderName,
      status: 'Demo Simulated',
    });
    setRedeemPoints(String(MIN_WITHDRAW_POINTS));
  };
  const unlockedCount = Object.keys(state.unlockedBadges || {}).length;

  const currentRankIndex = STUDY_RANKS.reduce((acc, r, idx) => {
    return state.points >= r.minPoints ? idx : acc;
  }, 0);
  const currentRank = STUDY_RANKS[currentRankIndex];
  const nextRank = STUDY_RANKS[currentRankIndex + 1] || null;
  const rankProgressPct = nextRank
    ? Math.min(
        100,
        Math.round(
          ((state.points - currentRank.minPoints) /
            Math.max(1, nextRank.minPoints - currentRank.minPoints)) *
            100
        )
      )
    : 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1E3D]">{t.rewards.title}</h1>
        <p className="text-sm text-slate-500">{t.rewards.subtitle}</p>
      </div>

      {/* Points & Rank Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0B1E3D] to-[#1E40AF] text-white p-6 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-blue-200">{t.rewards.totalPoints}</div>
            <div className="text-3xl font-black text-amber-300 mt-1 flex items-center gap-2">
              <Sparkles className="w-6 h-6" />
              <span>{state.points}</span>
            </div>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-blue-200">{t.rewards.completedChapters}</div>
            <div className="text-3xl font-black mt-1">{completedChaptersCount}</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-blue-200">{t.rewards.dailyGoalStatus}</div>
            <div className="text-3xl font-black text-emerald-300 mt-1">
              {todayStats.sessions}/{dailyGoal} ({dailyPercent}%)
            </div>
          </div>
        </div>

        {/* Rank Progress */}
        <div className="mt-5 pt-4 border-t border-white/15">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
            <span>
              {t.rewards.currentRank}:{' '}
              <strong className="text-amber-300 text-sm">{currentRank.name}</strong> ({currentRank.badge})
            </span>
            {nextRank ? (
              <span className="text-blue-200">
                {t.rewards.nextRank}: <strong className="text-white">{nextRank.name}</strong> (
                {nextRank.minPoints - state.points} pts to go)
              </span>
            ) : (
              <span className="text-emerald-300 font-bold">Top Rank Achieved!</span>
            )}
          </div>
          <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${rankProgressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Achievement Badges Grid */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-[#0B1E3D]">{t.rewards.badgesTitle}</h2>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700">
            {unlockedCount} / {BADGE_DEFINITIONS.length} {t.rewards.unlocked}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlockedDate = state.unlockedBadges?.[badge.id];
            const isUnlocked = Boolean(unlockedDate);

            // Live progress hint
            let progressLabel = '';
            if (badge.id === 'first-step')
              progressLabel = `${Math.min(1, state.totalSessionsCompleted)}/1 session`;
            if (badge.id === 'focus-master')
              progressLabel = `${Math.min(3, todayStats.sessions)}/3 today`;
            if (badge.id === 'consistency-champion')
              progressLabel = `${Math.min(5, streak)}/5 days`;
            if (badge.id === 'chapter-finisher')
              progressLabel = `${Math.min(1, completedChaptersCount)}/1 chapter`;
            if (badge.id === 'weekly-star')
              progressLabel = `${weeklySessionsTotal}/${dailyGoal * 5} this week`;
            if (badge.id === 'planner-pro') {
              const doneTasks = state.tasks.filter((tk) => tk.completed).length;
              progressLabel = `${Math.min(3, doneTasks)}/3 tasks`;
            }

            return (
              <div
                key={badge.id}
                className={`rounded-2xl p-5 border transition-all ${
                  isUnlocked
                    ? 'bg-white border-blue-200 shadow-sm'
                    : 'bg-slate-50/80 border-slate-200/80 opacity-85'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isUnlocked
                        ? `bg-gradient-to-br ${badge.accent} text-white shadow-md`
                        : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    <BadgeIcon name={badge.icon} className="w-6 h-6" />
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                      isUnlocked
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isUnlocked ? t.rewards.unlocked : t.rewards.locked}
                  </span>
                </div>

                <h3 className="mt-3 font-bold text-base text-[#0B1E3D]">{badge.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{badge.desc}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-600">+{badge.bonusPoints} pts</span>
                  <span className="text-slate-500">
                    {isUnlocked ? `Earned ${unlockedDate}` : progressLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Virtual Ranks List */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-base font-bold text-[#0B1E3D] mb-4">{t.rewards.milestonesTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {STUDY_RANKS.map((rank) => {
            const reached = state.points >= rank.minPoints;
            return (
              <div
                key={rank.name}
                className={`p-3.5 rounded-2xl border text-center ${
                  reached
                    ? 'bg-blue-50/70 border-blue-300'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                  {rank.badge}
                </div>
                <div className="font-bold text-sm text-[#0B1E3D] mt-1">{rank.name}</div>
                <div className="text-xs text-slate-500 mt-1">{rank.minPoints} pts</div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <span>{t.rewards.virtualNote}</span>
        </div>
      </section>

      {/* Wallet & Payout Methods (Simulated Demo) */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0B1E3D]">Reward Wallet & Withdrawals</h2>
              <p className="text-xs text-slate-500">
                10 points = ₹1 • Minimum withdrawal: {MIN_WITHDRAW_POINTS} points (₹{MIN_WITHDRAW_POINTS / POINTS_PER_RUPEE})
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold self-start sm:self-auto">
            Demo Preview • No Real Money Sent
          </span>
        </div>

        {/* Demo Disclaimer */}
        <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <span>
            <strong>Simulated Payout Demo:</strong> This lets you test saving a UPI/bank method and redeeming points in your browser. No real money is transferred—real payouts require a secure backend, a live payment gateway (such as RazorpayX or Stripe), KYC verification, and parent/guardian consent.
          </span>
        </div>

        {/* Wallet Balance Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="text-xs text-slate-500">Available Points</div>
            <div className="text-2xl font-extrabold text-[#0B1E3D] mt-1">{state.points} pts</div>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
            <div className="text-xs text-emerald-700">Redeemable Value (Demo)</div>
            <div className="text-2xl font-extrabold text-emerald-700 mt-1">
              ₹{walletBalanceInr.toFixed(2)}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80">
            <div className="text-xs text-blue-700">Total Withdrawn (Demo)</div>
            <div className="text-2xl font-extrabold text-blue-700 mt-1">
              ₹{totalWithdrawnInr.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Cash vs Voucher Redemption Mode Toggle */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setPayoutTab('cash');
              setWithdrawError('');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-colors ${
              payoutTab === 'cash'
                ? 'bg-[#0B1E3D] text-white border-[#0B1E3D]'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span>Cash (UPI / Bank Demo)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPayoutTab('voucher');
              setWithdrawError('');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-colors ${
              payoutTab === 'voucher'
                ? 'bg-[#0B1E3D] text-white border-[#0B1E3D]'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span>Gift & Study Vouchers (Demo)</span>
          </button>
        </div>

        {payoutTab === 'voucher' && (
          <div className="space-y-3">
            {withdrawError && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{withdrawError}</span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {VOUCHER_CATALOG.map((v) => (
                <div
                  key={v.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Gift className="w-5 h-5 text-blue-600" />
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        ₹{v.amountInr} Value
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-[#0B1E3D] mt-2">{v.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Costs {v.coins} coins</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRedeemVoucher(v)}
                    className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                  >
                    Redeem Demo Voucher
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 ${payoutTab === 'voucher' ? 'hidden' : ''}`}>
          {/* Left: Add & Manage Payout Methods */}
          <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-4">
            <h3 className="font-bold text-sm text-[#0B1E3D]">1. Payout Method</h3>

            {/* Saved Methods List */}
            {paymentMethods.length > 0 && (
              <div className="space-y-2">
                {paymentMethods.map((m) => (
                  <div
                    key={m.id}
                    className={`flex items-center justify-between gap-2 p-3 rounded-xl border bg-white ${
                      selectedMethodId === m.id ? 'border-blue-500 ring-1 ring-blue-500' : 'border-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedMethodId(m.id)}
                      className="flex items-center gap-2.5 text-left flex-1 min-w-0"
                    >
                      {m.type === 'upi' ? (
                        <Smartphone className="w-4 h-4 text-blue-600 shrink-0" />
                      ) : (
                        <Landmark className="w-4 h-4 text-indigo-600 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#0B1E3D] truncate">
                          {m.holderName} • {m.label}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">{m.detail}</div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeletePaymentMethod(m.id)}
                      aria-label="Remove payment method"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Toggle UPI vs Bank */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMethodType('upi');
                  setMethodError('');
                }}
                className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border ${
                  methodType === 'upi'
                    ? 'bg-[#0B1E3D] text-white border-[#0B1E3D]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>UPI ID</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMethodType('bank');
                  setMethodError('');
                }}
                className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border ${
                  methodType === 'bank'
                    ? 'bg-[#0B1E3D] text-white border-[#0B1E3D]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Landmark className="w-3.5 h-3.5" />
                <span>Bank Account</span>
              </button>
            </div>

            {methodError && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{methodError}</span>
              </div>
            )}

            <form onSubmit={handleSaveMethod} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Account / UPI Holder Name
                </label>
                <input
                  type="text"
                  value={holderName}
                  onChange={(e) => setHolderName(e.target.value)}
                  placeholder="e.g., Parent or Student Name"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {methodType === 'upi' ? (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Demo UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="e.g., student@upi"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Account Number (Demo)
                    </label>
                    <input
                      type="text"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      placeholder="123456789012"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      IFSC Code
                    </label>
                    <input
                      type="text"
                      value={ifscCode}
                      onChange={(e) => setIfscCode(e.target.value)}
                      placeholder="SBIN0001234"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={guardianApproved}
                  onChange={(e) => setGuardianApproved(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>I confirm parent/guardian permission (required for students under 18).</span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
              >
                Save Payout Method
              </button>
            </form>
          </div>

          {/* Right: Request Withdrawal & History */}
          <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-[#0B1E3D]">2. Request Demo Withdrawal</h3>

              {withdrawError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{withdrawError}</span>
                </div>
              )}

              <form onSubmit={handleWithdraw} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Points to Redeem
                  </label>
                  <input
                    type="number"
                    min={MIN_WITHDRAW_POINTS}
                    step="10"
                    value={redeemPoints}
                    onChange={(e) => setRedeemPoints(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-[#0B1E3D] focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
                    <div className="flex gap-1.5">
                      {[100, 250, 500].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setRedeemPoints(String(preset))}
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-blue-400 text-[11px] font-semibold text-slate-700"
                        >
                          {preset} pts
                        </button>
                      ))}
                      {state.points >= MIN_WITHDRAW_POINTS && (
                        <button
                          type="button"
                          onClick={() => setRedeemPoints(String(state.points))}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-[11px] font-bold text-blue-700"
                        >
                          Max
                        </button>
                      )}
                    </div>
                    <span className="text-xs font-bold text-emerald-700">
                      = ₹{((Math.max(0, Number(redeemPoints) || 0)) / POINTS_PER_RUPEE).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  <span>Submit Demo Withdrawal</span>
                </button>
              </form>
            </div>

            {/* Withdrawal History */}
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1E3D] mb-2.5">
                <History className="w-4 h-4 text-blue-600" />
                <span>Withdrawal History ({withdrawals.length})</span>
              </div>

              {withdrawals.length === 0 ? (
                <p className="text-xs text-slate-500 bg-white rounded-xl p-3 border border-dashed border-slate-200 text-center">
                  No withdrawals yet. Complete study sessions to earn {MIN_WITHDRAW_POINTS}+ points and try a demo payout.
                </p>
              ) : (
                <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                  {withdrawals.map((w) => (
                    <div
                      key={w.id}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-slate-200 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-[#0B1E3D] truncate">
                          ₹{w.amountInr.toFixed(2)} ({w.pointsUsed} pts)
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {w.methodLabel}: {w.methodDetail} • {w.date}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] shrink-0">
                        {w.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 13. STUDENT PROFILE & SETTINGS SCREEN
// ============================================================================
function ProfileScreen({ t, state, onSaveProfile, onRequestReset }) {
  const [name, setName] = useState(state.profile.name);
  const [studentClass, setStudentClass] = useState(state.profile.studentClass);
  const [examGoal, setExamGoal] = useState(state.profile.examGoal);
  const [selectedSubjects, setSelectedSubjects] = useState(state.profile.selectedSubjects);
  const [language, setLanguage] = useState(state.profile.language);
  const [dailyGoal, setDailyGoal] = useState(state.profile.dailyGoal);
  const [planId, setPlanId] = useState(state.profile.planId || 'trial-2');
  const [error, setError] = useState('');

  const toggleSubject = (id) => {
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t.onboarding.nameError);
      return;
    }
    if (selectedSubjects.length === 0) {
      setError(t.onboarding.subjectError);
      return;
    }
    setError('');
    onSaveProfile({
      name: name.trim(),
      studentClass,
      examGoal,
      selectedSubjects,
      language,
      dailyGoal: Number(dailyGoal) || 4,
      planId,
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1E3D]">{t.profile.title}</h1>
        <p className="text-sm text-slate-500">{t.profile.subtitle}</p>
      </div>

      {/* Summary Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#0B1E3D] text-white flex items-center justify-center text-xl font-extrabold">
            {(state.profile.name || 'S').charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0B1E3D]">{state.profile.name}</h2>
            <p className="text-xs text-slate-500">
              {state.profile.studentClass} • {state.profile.examGoal}
            </p>
          </div>
        </div>
        <div className="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm font-extrabold flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>{state.points} pts</span>
        </div>
      </div>

      {/* Preferences Form */}
      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-5"
      >
        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {t.onboarding.nameLabel}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {t.onboarding.classLabel}
            </label>
            <select
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {CLASSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {t.onboarding.examLabel}
            </label>
            <select
              value={examGoal}
              onChange={(e) => setExamGoal(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {EXAM_GOALS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {t.onboarding.langLabel}
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">
            {t.onboarding.subjectsLabel}
          </label>
          <div className="flex flex-wrap gap-2">
            {state.subjects.map((sub) => {
              const active = selectedSubjects.includes(sub.id);
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => toggleSubject(sub.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#0B1E3D] text-white border-[#0B1E3D]'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {active && <Check className="w-3.5 h-3.5" />}
                  <span>{sub.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold text-slate-700">{t.onboarding.goalLabel}</label>
            <span className="text-sm font-bold text-blue-600">{dailyGoal} sessions/day</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={dailyGoal}
            onChange={(e) => setDailyGoal(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Active Study Plan (Demo Preview)
          </label>
          <select
            value={planId}
            onChange={(e) => setPlanId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            {SUBSCRIPTION_PLANS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {p.priceLabel}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm"
        >
          {t.profile.saveChanges}
        </button>
      </form>

      {/* Account Settings & Local Storage Info */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-[#0B1E3D]">{t.profile.dataTitle}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">{t.profile.dataNote}</p>
        <button
          type="button"
          onClick={onRequestReset}
          className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold inline-flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{t.profile.resetBtn}</span>
        </button>
      </div>
    </div>
  );
}