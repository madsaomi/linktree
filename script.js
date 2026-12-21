(function () {
    'use strict';

    const STORE = 'linktree-data';
    const THEME_KEY = 'linktree-theme';
    const BG_KEY = 'linktree-bg';
    const LANG_KEY = 'linktree-lang';

    var currentLang = 'en';

    var LANG = {
        ru: {
            'profile.title': 'Full-Stack Developer',
            'profile.bio': 'Создаю современные веб-приложения',
            'section.links': 'Ссылки',
            'section.projects': 'Проекты',
            'editor.title': 'Редактор',
            'editor.profile': 'Профиль',
            'editor.avatar': 'Фото URL',
            'editor.name': 'Имя',
            'editor.job': 'Должность',
            'editor.bio': 'О себе',
            'editor.email': 'Email',
            'editor.links': 'Ссылки',
            'editor.addLink': '+ Добавить ссылку',
            'editor.projects': 'Проекты',
            'editor.addProject': '+ Добавить проект',
            'editor.appearance': 'Оформление',
            'editor.palette': 'Палитра',
            'editor.gradient': 'Градиентный текст',
            'editor.glass': 'Стекло (glassmorphism)',
            'editor.save': 'Сохранить',
            'editor.noLinks': 'Нет ссылок',
            'editor.noProjects': 'Нет проектов',
            'empty.links': 'Ссылки пока не добавлены',
            'empty.projects': 'Проекты пока не добавлены',
            'bg.title': 'Фон',
            'bg.animate': 'Анимировать фон',
            'modal.edit': 'Редактировать',
            'modal.addLink': 'Добавить ссылку',
            'modal.addProject': 'Добавить проект',
            'modal.title': 'Название',
            'modal.url': 'URL',
            'modal.icon': 'Иконка',
            'modal.desc': 'Описание',
            'modal.delete': 'Удалить',
            'modal.confirmDelete': 'Удалить этот элемент?',
            'modal.cancel': 'Отмена',
            'modal.save': 'Сохранить',
            'preloader.text': 'Загружаем...',
            'footer.made': 'Сделано с',
            'share.title': 'Поделиться',
            'theme.label': 'Тема',
            'editor.label': 'Редактор',
            'bg.label': 'Фон',
            'scroll.label': 'Наверх',
            'share.label': 'Поделиться',
            'lang.label': 'EN',
        },
        en: {
            'profile.title': 'Full-Stack Developer',
            'profile.bio': 'Building modern web apps',
            'section.links': 'Links',
            'section.projects': 'Projects',
            'editor.title': 'Editor',
            'editor.profile': 'Profile',
            'editor.avatar': 'Avatar URL',
            'editor.name': 'Name',
            'editor.job': 'Job Title',
            'editor.bio': 'About',
            'editor.email': 'Email',
            'editor.links': 'Links',
            'editor.addLink': '+ Add Link',
            'editor.projects': 'Projects',
            'editor.addProject': '+ Add Project',
            'editor.appearance': 'Appearance',
            'editor.palette': 'Palette',
            'editor.gradient': 'Gradient Text',
            'editor.glass': 'Glassmorphism',
            'editor.save': 'Save',
            'editor.noLinks': 'No links',
            'editor.noProjects': 'No projects',
            'empty.links': 'No links added yet',
            'empty.projects': 'No projects added yet',
            'bg.title': 'Background',
            'bg.animate': 'Animate background',
            'modal.edit': 'Edit',
            'modal.addLink': 'Add Link',
            'modal.addProject': 'Add Project',
            'modal.title': 'Title',
            'modal.url': 'URL',
            'modal.icon': 'Icon',
            'modal.desc': 'Description',
            'modal.delete': 'Delete',
            'modal.confirmDelete': 'Delete this item?',
            'modal.cancel': 'Cancel',
            'modal.save': 'Save',
            'preloader.text': 'Loading...',
            'footer.made': 'Made with',
            'share.title': 'Share',
            'theme.label': 'Theme',
            'editor.label': 'Editor',
            'bg.label': 'Background',
            'scroll.label': 'Scroll to top',
            'share.label': 'Share',
            'lang.label': 'RU',
        },
    };

    function t(key) {
        var lang = LANG[currentLang];
        return lang && lang[key] !== undefined ? lang[key] : key;
    }

    var BG_NAMES_RU = {
        'dark-default': 'Тёмный', 'dark-purple': 'Фиолетовый', 'dark-blue': 'Синий',
        'dark-warm': 'Тёплый', 'dark-green': 'Зелёный', 'dark-midnight': 'Полночь',
        'dark-rose': 'Роза', 'dark-amber': 'Янтарь', 'dim-default': 'Dim',
        'dim-purple': 'Серый', 'dim-blue': 'Синева', 'dim-warm': 'Уют',
        'light-default': 'Светлый', 'light-purple': 'Лаванда', 'light-blue': 'Небо',
        'light-warm': 'Теплый',
    };

    var BG_NAMES_EN = {
        'dark-default': 'Dark', 'dark-purple': 'Purple', 'dark-blue': 'Blue',
        'dark-warm': 'Warm', 'dark-green': 'Green', 'dark-midnight': 'Midnight',
        'dark-rose': 'Rose', 'dark-amber': 'Amber', 'dim-default': 'Dim',
        'dim-purple': 'Gray', 'dim-blue': 'Azure', 'dim-warm': 'Cozy',
        'light-default': 'Light', 'light-purple': 'Lavender', 'light-blue': 'Sky',
        'light-warm': 'Warm Light',
    };

    function bgName(id) {
        var names = currentLang === 'en' ? BG_NAMES_EN : BG_NAMES_RU;
        return names[id] || id;
    }

    var PALETTE_NAMES_RU = { default: 'Фиолетовый', ocean: 'Океан', forest: 'Лес', sunset: 'Закат', neon: 'Неон', midnight: 'Полночь' };
    var PALETTE_NAMES_EN = { default: 'Purple', ocean: 'Ocean', forest: 'Forest', sunset: 'Sunset', neon: 'Neon', midnight: 'Midnight' };

    function pName(id) {
        var names = currentLang === 'en' ? PALETTE_NAMES_EN : PALETTE_NAMES_RU;
        return names[id] || id;
    }

    const ICONS = {
        github: '<svg viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.73.083-.73 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
        twitter: '<svg viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>',
        youtube: '<svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
        telegram: '<svg viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
        email: '<svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
        website: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>',
        instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
        figma: '<svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 118 0 4 4 0 01-8 0zM4 20a4 4 0 014-4h4v4a4 4 0 11-8 0zM12 4a4 4 0 014 4H8a4 4 0 014-4zM4 12a4 4 0 014-4h4v8H8a4 4 0 01-4-4z"/></svg>',
        discord: '<svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
        tiktok: '<svg viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
        snapchat: '<svg viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.85 14.06c-.23.28-.55.42-.97.42-.32 0-.72.07-1.22.22-.14.04-.42.15-.75.33-.38.2-.88.4-1.56.4-.67 0-1.17-.2-1.55-.4-.33-.18-.61-.29-.75-.33-.5-.15-.9-.22-1.22-.22-.42 0-.74-.14-.97-.42-.3-.37-.28-.82-.07-1.32.02-.04.04-.08.06-.12.24-.43.62-.9 1.07-1.19.41-.27.84-.43 1.04-.52-.13-.28-.31-.59-.4-.87-.05-.14-.09-.26-.12-.35-.08-.23-.2-.54-.2-.86 0-.16.06-.5.39-.71.1-.06.22-.1.35-.1.27 0 .49.12.66.27.01.01.02.02.03.03.05-.78.24-1.48.57-2.1.52-.99 1.27-1.66 2.11-2.06.41-.2.77-.31.97-.38l.06-.02c.18-.1.29-.27.29-.47 0-.32-.3-.57-.67-.57h-.02c.03-.18.06-.36.06-.55 0-.68-.5-1.23-1.12-1.23s-1.12.55-1.12 1.23c0 .19.03.37.06.55h-.02c-.37 0-.67.25-.67.57 0 .2.11.37.29.47l.06.02c.2.07.56.18.97.38.84.4 1.59 1.07 2.11 2.06.33.62.52 1.32.57 2.1.01-.01.02-.02.03-.03.17-.15.39-.27.66-.27.13 0 .25.04.35.1.33.21.39.55.39.71 0 .32-.12.63-.2.86-.03.09-.07.21-.12.35-.09.28-.27.59-.4.87.2.09.63.25 1.04.52.45.29.83.76 1.07 1.19.02.04.04.08.06.12.21.5.23.95-.07 1.32z"/></svg>',
        reddit: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.86 11.04c.1.37.14.75.07 1.13-.16.9-.8 1.68-1.67 2.15-1.37.74-3.3.95-4.26.95-.96 0-2.89-.21-4.26-.95-.87-.47-1.51-1.25-1.67-2.15-.07-.38-.03-.76.07-1.13-.36-.1-.63-.4-.63-.79 0-.44.36-.8.8-.8.2 0 .38.07.53.2.71-.72 1.72-1.18 2.84-1.28l.64-2.93c.02-.09.08-.16.17-.19l3.19-1.06c.09-.03.18 0 .24.07l1.62 2.22c.63-.24 1.34-.2 1.94.11.88-.83 2.3-.81 3.15.04.44.44.64 1.02.57 1.59-.07.55-.37 1.01-.8 1.29.01.01.01.02.01.04 0 .39-.27.69-.63.79zM9.2 11.4c-.46 0-.84.38-.84.84 0 .46.38.84.84.84.46 0 .84-.38.84-.84 0-.46-.37-.84-.84-.84zm1.85 3.67c.19.19.45.29.95.29.5 0 .76-.1.95-.29.14-.14.38-.14.52 0 .14.14.14.38 0 .52-.33.33-.85.46-1.47.46-.62 0-1.14-.13-1.47-.46-.14-.14-.14-.38 0-.52.14-.14.38-.14.52 0zm3.75-2.83c-.46 0-.84-.38-.84-.84 0-.46.38-.84.84-.84.46 0 .84.38.84.84 0 .46-.38.84-.84.84z"/></svg>',
        pinterest: '<svg viewBox="0 0 24 24"><path d="M12 0C5.372 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.403.042-3.438.218-.932 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.628 0 12-5.372 12-12 0-6.627-5.372-12-12-12z"/></svg>',
        facebook: '<svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
        spotify: '<svg viewBox="0 0 24 24"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>',
        twitch: '<svg viewBox="0 0 24 24"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/></svg>',
        medium: '<svg viewBox="0 0 24 24"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42c1.87 0 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>',
        devto: '<svg viewBox="0 0 24 24"><path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .68-.12.83-.34.16-.23.24-.62.24-1.18v-1.5c0-.5-.08-.87-.23-1.02l-.04-.02.01.01v-.59zm3.4.38c-.13-.18-.37-.27-.74-.27-.28 0-.5.07-.68.22l-.01.01v2.37c.19.18.44.27.74.27.29 0 .53-.1.68-.3.15-.2.24-.51.24-.93v-.55c0-.44-.09-.75-.23-.93v.11zm9.32-3.24v.02l.05.02v-.04h-4.98v3.06h3.26v2.58h-3.26v3.05H20.2v.04h.04v-8.73h.49l.01-.01v.01zm-6.11 2.42c-.25-.24-.58-.35-1.01-.35-.44 0-.82.12-1.13.36-.31.24-.54.59-.69 1.03-.14.44-.21.96-.21 1.54v.45c0 .6.08 1.14.25 1.59.17.46.42.81.74 1.07.33.25.72.38 1.18.38.46 0 .83-.12 1.12-.36.37-.3.57-.71.67-1.16l-.04-.02h.04l-.13-.55h-.85c-.05.15-.13.27-.23.37-.14.13-.33.2-.57.2-.27 0-.48-.1-.63-.3s-.25-.51-.29-.92h2.68l.01-.45c0-.5-.07-.97-.22-1.4-.16-.44-.39-.78-.69-1.03l.01.01zM24 2.16v19.68c0 .65-.53 1.18-1.18 1.18H1.18C.53 23.02 0 22.49 0 21.84V2.16C0 1.51.53.98 1.18.98h21.65c.65 0 1.17.53 1.17 1.18zM8.59 16.19l-2.74.01-.01-6.53-.01-2.09h2.7c.88 0 1.54.19 1.99.56.46.38.69.94.69 1.69v1.64c0 .59-.14 1.06-.42 1.42-.29.36-.7.6-1.23.72l2.01 2.58h-1.38l-1.6-2.46v2.46h.01.01v.01-.01zm6.64-8.61l.01 2.09v6.43l-2.69-.01-.01-6.44v-2.07h2.69zm3.17 8.83h-1.44l-.01-8.83h1.45v8.83z"/></svg>',
        stackoverflow: '<svg viewBox="0 0 24 24"><path d="M18.986 21.865v-6.404h2.134V24H1.844v-8.539h2.13v6.404h15.012zM6.111 19.731H16.85v-2.137H6.111v2.137zm.259-4.852l10.48 2.189.451-2.07-10.478-2.187-.453 2.068zm1.359-5.056l9.705 4.53.903-1.95-9.706-4.53-.902 1.936v.014zm2.715-4.785l8.217 6.855 1.359-1.62-8.217-6.853-1.359 1.618zM15.751 0l-1.746 1.294 6.405 8.604 1.746-1.294L15.749 0h.002z"/></svg>',
        gitlab: '<svg viewBox="0 0 24 24"><path d="M12 23.1l5.6-17.3c.2-.7-.3-1.4-1-1.4H7.4c-.7 0-1.2.7-1 1.4L12 23.1z"/><path d="M18.7 8.5l-6.7 14.6L18.7 8.5zM5.3 8.5l6.7 14.6L5.3 8.5z"/><path d="M20.4 8.5H3.6l-1.9 5.8c-.1.4 0 .9.4 1.1L12 23.1 20.4 8.5z"/><path d="M12 23.1l3.4-10.4H8.6L12 23.1z"/><path d="M3.6 8.5l-1.9 5.8c-.1.4 0 .9.4 1.1L12 23.1 3.6 8.5zM20.4 8.5l1.9 5.8c.1.4 0 .9-.4 1.1L12 23.1l8.4-14.6z"/><path d="M12 23.1l-3.4-10.4H3.6L12 23.1zM12 23.1l3.4-10.4h5L12 23.1z"/><path d="M6.8 12.7H3.6L12 23.1 6.8 12.7zM17.2 12.7H12l5.2 10.4 3.2-10.4h-3.2z"/></svg>',
        codepen: '<svg viewBox="0 0 24 24"><path d="M12 2L22 8.5v7L12 22 2 15.5v-7L12 2zm0 3.89L5.5 9.47v5.06L12 18.11l6.5-3.58V9.47L12 5.89zm-1 9.8l-3.5-1.93V12.8l3.5 1.93v.96zm0-2.09l-3.11-1.71 3.11-1.71 3.11 1.71-3.11 1.71zm1 2.09v-.96l3.5-1.93v1.06l-3.5 1.93zm0-4.56l3.11-1.71-3.11-1.71-3.11 1.71L12 11.12z"/></svg>',
        dribbble: '<svg viewBox="0 0 24 24"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.29zm10.335 3.483c-.218.29-1.91 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z"/></svg>',
        whatsapp: '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
        slack: '<svg viewBox="0 0 24 24"><path d="M5.042 15.166a2.52 2.52 0 01-2.52 2.52A2.521 2.521 0 010 15.166a2.521 2.521 0 012.52-2.52h2.523v2.52zM6.313 15.166a2.521 2.521 0 012.52-2.52 2.521 2.521 0 012.52 2.52v6.313a2.521 2.521 0 01-2.52 2.52 2.521 2.521 0 01-2.52-2.52v-6.313zM8.833 5.042a2.521 2.521 0 01-2.52-2.52 2.521 2.521 0 012.52-2.52 2.521 2.521 0 012.52 2.52v2.523H8.833v-.003zM8.833 6.313a2.521 2.521 0 012.52 2.52 2.521 2.521 0 01-2.52 2.52H2.52A2.521 2.521 0 010 8.833a2.521 2.521 0 012.52-2.52h6.313zM18.958 8.833a2.521 2.521 0 012.52-2.52 2.521 2.521 0 012.52 2.52 2.521 2.521 0 01-2.52 2.52h-2.52V8.833zM17.687 8.833a2.521 2.521 0 01-2.52 2.52 2.521 2.521 0 01-2.52-2.52V2.52a2.521 2.521 0 012.52-2.52 2.521 2.521 0 012.52 2.52v6.313zM15.167 18.958a2.521 2.521 0 012.52 2.52 2.521 2.521 0 01-2.52 2.52 2.521 2.521 0 01-2.52-2.52v-2.52h2.52zM15.167 17.687a2.521 2.521 0 01-2.52-2.52 2.521 2.521 0 012.52-2.52h6.313a2.521 2.521 0 012.52 2.52 2.521 2.521 0 01-2.52 2.52h-6.313z"/></svg>',
        notion: '<svg viewBox="0 0 24 24"><path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466l1.823 1.447zm-2.98 1.58c0 .37.14.606.606.606l14.423-.839c.28 0 .42-.14.42-.373l-.327-2.145c0-.28-.14-.42-.373-.373L2.132 5.135c-.466.047-.653.28-.653.653zm15.027 1.584c-.373.047-.513.28-.513.606v13.683c0 .373.14.653.56.606l6.113-.793c.373-.047.56-.28.56-.606V6.338c0-.373-.28-.606-.56-.56l-6.16.793zm-5.387-.233c-.373.047-.513.28-.513.607v13.216c0 .374.14.653.513.607l5.433-.793c.373-.047.56-.28.56-.607V7.39c0-.373-.28-.606-.56-.56l-5.433.793zM2.546 7.41c-.373.047-.56.28-.56.607v13.403c0 .373.187.606.56.56l5.433-.793c.373-.047.56-.28.56-.606V7.97c0-.374-.187-.607-.56-.56l-5.433.793z"/></svg>',
        producthunt: '<svg viewBox="0 0 24 24"><path d="M13.6 8.4H10v3.2h3.6c.8 0 1.6-.7 1.6-1.6s-.7-1.6-1.6-1.6zM12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm1.6 13.6H10v4H7.2V6.4h6.4c2.6 0 4.8 2.1 4.8 4.8s-2.2 4.8-4.8 4.8z"/></svg>',
        patreon: '<svg viewBox="0 0 24 24"><path d="M0 .48v23.04h4.22V.48zm15.385 0c-4.764 0-8.641 3.88-8.641 8.65 0 4.755 3.877 8.623 8.641 8.623 4.75 0 8.615-3.868 8.615-8.623C24 4.36 20.136.48 15.385.48z"/></svg>',
        kofi: '<svg viewBox="0 0 24 24"><path d="M23.881 8.948c-.773-1.565-2.457-2.527-5.042-2.527H13.47l-.39-2.324c-.048-.283-.348-.583-.782-.583H5.729c-.318 0-.604.233-.696.543L2.227 16.32c-.078.304.086.545.354.545H6.33l-1.57 7.408c-.04.225.018.469.212.585.159.097.342.097.524.097.127 0 .256-.031.372-.097l10.41-5.678c1.172 3.08 3.328 4.57 6.642 4.57.478 0 1.105-.032 1.806-.102.214-.021.39-.198.39-.416V9.795c0-.31-.154-.602-.375-.847zm-2.848 8.556c-.27.028-.586.042-.95.042-2.162 0-3.876-.707-5.189-2.138l-.122-.134-.14.106a5.444 5.444 0 01-2.212 1.124l.042-.084 1.205-5.688h4.614c1.858 0 3.308.59 4.207 1.711.894 1.111.933 2.632.116 4.145-.088.162-.209.345-.322.461l-.16.156.087.148c.367.624.564 1.283.564 1.957 0 .679-.243 1.316-.719 1.897-.481.59-1.147.966-1.936 1.09-.939.147-2.06.141-3.329-.019l-.124-.015z"/></svg>',
        calendly: '<svg viewBox="0 0 24 24"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm5.5 14.5c-.8.8-2.1.8-2.9 0l-2.6-2.6-2.6 2.6c-.8.8-2.1.8-2.9 0-.8-.8-.8-2.1 0-2.9l2.6-2.6-2.6-2.6c-.8-.8-.8-2.1 0-2.9.8-.8 2.1-.8 2.9 0l2.6 2.6 2.6-2.6c.8-.8 2.1-.8 2.9 0 .8.8.8 2.1 0 2.9l-2.6 2.6 2.6 2.6c.8.8.8 2.1 0 2.9z"/></svg>',
        steam: '<svg viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 2.705.896 5.203 2.403 7.213l3.7-1.535a4.5 4.5 0 008.578.738l3.257-1.488A5.5 5.5 0 0024 12.5V12c0-6.627-5.373-12-12-12zm-3.5 16.5a2.5 2.5 0 01-2.45-2.018l.89.37a1.5 1.5 0 101.16-2.768l-.898-.373A2.5 2.5 0 118.5 16.5zm10.37-1.874l-4.53 2.07a3.5 3.5 0 01-4.917-2.08l3.85-1.597a2.5 2.5 0 10-.46-1.864l-3.854 1.6a3.5 3.5 0 015.636-1.212l4.53-2.07a1.5 1.5 0 111.744 2.153z"/></svg>',
        link: '<svg viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>',
        code: '<svg viewBox="0 0 24 24"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>',
        apple: '<svg viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>',
    };

    const ICON_LIST = Object.keys(ICONS);

    const PALETTES = [
        { id: 'default', name: 'Фиолетовый', color: '#7c5cfc' },
        { id: 'ocean', name: 'Океан', color: '#0ea5e9' },
        { id: 'forest', name: 'Лес', color: '#10b981' },
        { id: 'sunset', name: 'Закат', color: '#f97316' },
        { id: 'neon', name: 'Неон', color: '#ec4899' },
        { id: 'midnight', name: 'Полночь', color: '#6366f1' },
    ];

    const PALETTE_VARS = {
        default: { accent: '#7c5cfc', 'accent-hover': '#6a48e8', 'accent-glow': 'rgba(124,92,252,0.15)' },
        ocean: { accent: '#0ea5e9', 'accent-hover': '#0284c7', 'accent-glow': 'rgba(14,165,233,0.15)' },
        forest: { accent: '#10b981', 'accent-hover': '#059669', 'accent-glow': 'rgba(16,185,129,0.15)' },
        sunset: { accent: '#f97316', 'accent-hover': '#ea580c', 'accent-glow': 'rgba(249,115,22,0.15)' },
        neon: { accent: '#ec4899', 'accent-hover': '#db2777', 'accent-glow': 'rgba(236,72,153,0.15)' },
        midnight: { accent: '#6366f1', 'accent-hover': '#4f46e5', 'accent-glow': 'rgba(99,102,241,0.15)' },
    };

    const PALETTE_KEY = 'linktree-palette';
    const GLASS_KEY = 'linktree-glass';
    const GRADIENT_KEY = 'linktree-gradient';

    const BACKGROUNDS = [
        { id: 'dark-default', name: 'Тёмный', theme: 'dark', css: '#0f0f0f' },
        { id: 'dark-purple', name: 'Фиолетовый', theme: 'dark', css: 'linear-gradient(135deg, #0f0a1a, #1a0a2e, #0f0a1a)' },
        { id: 'dark-blue', name: 'Синий', theme: 'dark', css: 'linear-gradient(135deg, #0a0a1a, #0a1628, #0a0a1a)' },
        { id: 'dark-warm', name: 'Тёплый', theme: 'dark', css: 'linear-gradient(135deg, #0f0a0a, #1a0f0a, #0f0a0a)' },
        { id: 'dark-green', name: 'Зелёный', theme: 'dark', css: 'linear-gradient(135deg, #0a0f0a, #0a1a0a, #0a0f0a)' },
        { id: 'dark-midnight', name: 'Полночь', theme: 'dark', css: 'linear-gradient(135deg, #050510, #0a0a20, #050510)' },
        { id: 'dark-rose', name: 'Роза', theme: 'dark', css: 'linear-gradient(135deg, #0f050a, #1a0a12, #0f050a)' },
        { id: 'dark-amber', name: 'Янтарь', theme: 'dark', css: 'linear-gradient(135deg, #0f0a05, #1a1208, #0f0a05)' },
        { id: 'dim-default', name: 'Dim', theme: 'dim', css: '#1a1b1e' },
        { id: 'dim-purple', name: 'Серый', theme: 'dim', css: 'linear-gradient(135deg, #1a1b1e, #1e1a2a, #1a1b1e)' },
        { id: 'dim-blue', name: 'Синева', theme: 'dim', css: 'linear-gradient(135deg, #1a1b1e, #1a1e28, #1a1b1e)' },
        { id: 'dim-warm', name: 'Уют', theme: 'dim', css: 'linear-gradient(135deg, #1a1b1e, #221e1a, #1a1b1e)' },
        { id: 'light-default', name: 'Светлый', theme: 'light', css: '#fafafa' },
        { id: 'light-purple', name: 'Лаванда', theme: 'light', css: 'linear-gradient(135deg, #fafafa, #f0eef6, #fafafa)' },
        { id: 'light-blue', name: 'Небо', theme: 'light', css: 'linear-gradient(135deg, #fafafa, #eef3f8, #fafafa)' },
        { id: 'light-warm', name: 'Теплый', theme: 'light', css: 'linear-gradient(135deg, #fafafa, #f8f0ea, #fafafa)' },
    ];

    const DEFAULT_DATA = {
        profile: {
            name: 'Your Name',
            title: 'Full-Stack Developer',
            bio: 'Building modern web apps',
            avatar: 'https://i.pravatar.cc/150?img=12',
            email: 'email@example.com',
        },
        links: [
            { id: 'l1', title: 'GitHub', url: '#', icon: 'github', clicks: 0 },
            { id: 'l2', title: 'LinkedIn', url: '#', icon: 'linkedin', clicks: 0 },
            { id: 'l3', title: 'Twitter / X', url: '#', icon: 'twitter', clicks: 0 },
            { id: 'l4', title: 'YouTube', url: '#', icon: 'youtube', clicks: 0 },
            { id: 'l5', title: 'Telegram', url: '#', icon: 'telegram', clicks: 0 },
        ],
        projects: [
            { id: 'p1', title: 'Project Alpha', url: '#', desc: 'Full-stack веб-приложение на React + Node.js', clicks: 0 },
            { id: 'p2', title: 'Mobile App', url: '#', desc: 'Нативное приложение на React Native', clicks: 0 },
            { id: 'p3', title: 'Dev Tools', url: '#', desc: 'CLI-утилита для автоматизации деплоя', clicks: 0 },
        ],
    };

    let data = loadData();
    let modalMode = null; // 'link' | 'project'
    let modalEditId = null;

    function loadData() {
        try {
            const raw = localStorage.getItem(STORE);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.profile && parsed.links && parsed.projects) {
                    return parsed;
                }
            }
        } catch (_) {}
        return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }

    function saveData() {
        localStorage.setItem(STORE, JSON.stringify(data));
    }

    function genId() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    }

    function detectIcon(url) {
        const u = url.toLowerCase();
        if (u.includes('github')) return 'github';
        if (u.includes('linkedin')) return 'linkedin';
        if (u.includes('twitter') || u.includes('x.com')) return 'twitter';
        if (u.includes('youtube') || u.includes('youtu.be')) return 'youtube';
        if (u.includes('t.me') || u.includes('telegram')) return 'telegram';
        if (u.includes('instagram')) return 'instagram';
        if (u.includes('figma')) return 'figma';
        if (u.includes('discord') || u.includes('discordapp')) return 'discord';
        if (u.includes('tiktok')) return 'tiktok';
        if (u.includes('snapchat')) return 'snapchat';
        if (u.includes('reddit')) return 'reddit';
        if (u.includes('pinterest')) return 'pinterest';
        if (u.includes('facebook') || u.includes('fb.com')) return 'facebook';
        if (u.includes('spotify')) return 'spotify';
        if (u.includes('twitch') || u.includes('twitch.tv')) return 'twitch';
        if (u.includes('medium.com')) return 'medium';
        if (u.includes('dev.to')) return 'devto';
        if (u.includes('stackoverflow') || u.includes('stackoverflow.com')) return 'stackoverflow';
        if (u.includes('gitlab')) return 'gitlab';
        if (u.includes('codepen')) return 'codepen';
        if (u.includes('dribbble')) return 'dribbble';
        if (u.includes('whatsapp') || u.includes('wa.me')) return 'whatsapp';
        if (u.includes('slack.com')) return 'slack';
        if (u.includes('notion') || u.includes('notion.so')) return 'notion';
        if (u.includes('producthunt') || u.includes('producthunt.com')) return 'producthunt';
        if (u.includes('patreon')) return 'patreon';
        if (u.includes('ko-fi') || u.includes('buymeacoffee') || u.includes('kofi')) return 'kofi';
        if (u.includes('calendly')) return 'calendly';
        if (u.includes('steam') || u.includes('steampowered')) return 'steam';
        if (u.includes('apple.com') || u.includes('apps.apple.com')) return 'apple';
        if (u.includes('mailto:')) return 'email';
        return 'link';
    }

    function render() {
        renderProfile();
        renderLinks();
        renderProjects();
        renderContact();
        renderSocial();
        renderEditPanel();
        observeCards();
    }

    function renderProfile() {
        var img = document.getElementById('avatarImg');
        var fallback = document.getElementById('avatarFallback');
        img.src = data.profile.avatar;
        img.style.display = '';
        fallback.style.display = 'none';
        img.onerror = function () {
            img.style.display = 'none';
            var initials = (data.profile.name || '?').charAt(0).toUpperCase();
            fallback.textContent = initials;
            fallback.style.display = '';
        };
        document.getElementById('profileName').textContent = data.profile.name;
        document.getElementById('profileTitle').textContent = data.profile.title === DEFAULT_DATA.profile.title ? t('profile.title') : data.profile.title;
        document.getElementById('profileBio').textContent = data.profile.bio === DEFAULT_DATA.profile.bio ? t('profile.bio') : data.profile.bio;
        document.getElementById('avatarImg').parentElement.style.animationDelay = '0s';
        document.getElementById('profileName').style.animationDelay = '0.08s';
        document.getElementById('profileTitle').style.animationDelay = '0.16s';
        document.getElementById('profileBio').style.animationDelay = '0.24s';
        var suffix = currentLang === 'en' ? ' | Portfolio' : ' | Портфолио';
        document.title = data.profile.name + suffix;
        document.querySelector('meta[property="og:title"]').content = data.profile.name + suffix;
        document.querySelector('meta[property="og:description"]').content = data.profile.bio === DEFAULT_DATA.profile.bio ? t('profile.bio') : data.profile.bio;
        document.querySelector('meta[property="og:image"]').content = data.profile.avatar;
        document.querySelector('meta[name="description"]').content = data.profile.bio === DEFAULT_DATA.profile.bio ? t('profile.bio') : data.profile.bio;
    }

    function renderLinks() {
        const container = document.getElementById('linksContainer');
        if (!data.links.length) {
            container.innerHTML = '<div class="empty-state" style="animation:card-enter 0.4s ease-out both">' + t('empty.links') + '</div>';
            return;
        }
        let html = '<div class="links-section"><div class="section-header" style="animation-delay:0s"><span class="section-title">' + t('section.links') + '</span></div>';
        data.links.forEach(function (link, i) {
            const iconHtml = ICONS[link.icon] || ICONS.link;
            const delay = (i + 1) * 0.06;
            html += '<a href="' + encodeAttr(link.url) + '" class="link-card" target="_blank" rel="noopener" data-id="' + link.id + '" style="animation-delay:' + delay + 's">';
            html += '<span class="link-icon">' + iconHtml + '</span>';
            html += '<span class="link-text">' + escapeHtml(link.title) + '</span>';
            if (link.clicks > 0) {
                html += '<span class="link-clicks">' + link.clicks + '</span>';
            }
            html += '<span class="link-arrow">&rarr;</span></a>';
        });
        html += '</div>';
        container.innerHTML = html;
    }

    function renderProjects() {
        const container = document.getElementById('projectsContainer');
        if (!data.projects.length) {
            container.innerHTML = '<div class="empty-state" style="animation:card-enter 0.4s ease-out both">' + t('empty.projects') + '</div>';
            return;
        }
        let html = '<div class="projects-section"><div class="section-header" style="animation-delay:0s"><span class="section-title">' + t('section.projects') + '</span></div>';
        data.projects.forEach(function (proj, i) {
            const delay = (i + 1) * 0.06;
            html += '<a href="' + encodeAttr(proj.url) + '" class="link-card project-card" target="_blank" rel="noopener" data-id="' + proj.id + '" style="animation-delay:' + delay + 's">';
            html += '<div class="project-info"><span class="project-name">' + escapeHtml(proj.title) + '</span>';
            html += '<span class="project-desc">' + escapeHtml(proj.desc || '') + '</span></div>';
            html += '<span class="link-arrow">&rarr;</span></a>';
        });
        html += '</div>';
        container.innerHTML = html;
    }

    function renderContact() {
        const link = document.getElementById('contactLink');
        const emailSpan = document.getElementById('contactEmail');
        const href = 'mailto:' + data.profile.email;
        link.href = href;
        emailSpan.textContent = data.profile.email;
    }

    function renderSocial() {
        const row = document.getElementById('socialRow');
        const socialLinks = data.links.filter(function (l) {
            return ['github', 'linkedin', 'twitter', 'telegram', 'instagram', 'youtube', 'website', 'figma'].indexOf(l.icon) !== -1;
        });
        if (!socialLinks.length) {
            row.innerHTML = '';
            return;
        }
        let html = '';
        socialLinks.slice(0, 5).forEach(function (link, i) {
            const iconHtml = ICONS[link.icon] || ICONS.link;
            html += '<a href="' + encodeAttr(link.url) + '" class="social-icon" target="_blank" rel="noopener" aria-label="' + escapeAttr(link.title) + '" style="animation-delay:' + (i * 0.06) + 's">' + iconHtml + '</a>';
        });
        row.innerHTML = html;
    }

    function updateClickBadges() {
        const container = document.getElementById('linksContainer');
        container.querySelectorAll('.link-card').forEach(function (card) {
            const id = card.dataset.id;
            const link = data.links.find(function (l) { return l.id === id; });
            let badge = card.querySelector('.link-clicks');
            if (link && link.clicks > 0) {
                if (!badge) {
                    badge = document.createElement('span');
                    badge.className = 'link-clicks';
                    card.insertBefore(badge, card.querySelector('.link-arrow'));
                }
                badge.textContent = link.clicks;
            } else if (badge) {
                badge.remove();
            }
        });
    }

    var cardsObserver = null;

    function observeCards() {
        if (cardsObserver) {
            cardsObserver.disconnect();
        }
        const cards = document.querySelectorAll('.link-card');
        cardsObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    cardsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });
        cards.forEach(function (card, i) {
            card.style.transitionDelay = i * 0.05 + 's';
            cardsObserver.observe(card);
        });
    }

    function trapFocus(container) {
        if (container._trapHandler) {
            container.removeEventListener('keydown', container._trapHandler);
        }
        var focusable = container.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (first) first.focus();
        container._trapHandler = function handler(e) {
            if (e.key !== 'Tab') return;
            var foc = container.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
            var f = foc[0], l = foc[foc.length - 1];
            if (e.shiftKey) {
                if (document.activeElement === f) { e.preventDefault(); l.focus(); }
            } else {
                if (document.activeElement === l) { e.preventDefault(); f.focus(); }
            }
        };
        container.addEventListener('keydown', container._trapHandler);
    }

    function releaseTrap(container) {
        if (container._trapHandler) {
            container.removeEventListener('keydown', container._trapHandler);
            container._trapHandler = null;
        }
    }

    function renderEditPanel() {
        renderEditLinks();
        renderEditProjects();
        document.getElementById('editAvatar').value = data.profile.avatar;
        document.getElementById('editName').value = data.profile.name;
        document.getElementById('editTitle').value = data.profile.title;
        document.getElementById('editBio').value = data.profile.bio;
        document.getElementById('editEmail').value = data.profile.email;
        var curPalette = localStorage.getItem(PALETTE_KEY) || 'default';
        renderPalette(curPalette);
    }

    function renderEditLinks() {
        const list = document.getElementById('editLinksList');
        if (!data.links.length) {
            list.innerHTML = '<p style="color:var(--text-secondary);font-size:0.85rem;padding:8px 0;">' + t('editor.noLinks') + '</p>';
            return;
        }
        let html = '';
        data.links.forEach(function (link, i) {
            const iconHtml = ICONS[link.icon] || ICONS.link;
            html += '<div class="edit-item">';
            html += '<span class="edit-item-icon">' + iconHtml + '</span>';
            html += '<div class="edit-item-info"><div class="edit-item-title">' + escapeHtml(link.title) + '</div><div class="edit-item-url">' + escapeHtml(link.url) + '</div></div>';
            html += '<div class="edit-item-actions">';
            html += '<button class="edit-item-btn" data-action="move-up" data-index="' + i + '" data-type="link" title="Вверх"><svg viewBox="0 0 24 24"><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg></button>';
            html += '<button class="edit-item-btn" data-action="move-down" data-index="' + i + '" data-type="link" title="Вниз"><svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg></button>';
            html += '<button class="edit-item-btn" data-action="edit" data-index="' + i + '" data-type="link" title="Изменить"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>';
            html += '<button class="edit-item-btn danger" data-action="delete" data-index="' + i + '" data-type="link" title="Удалить"><svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>';
            html += '</div></div>';
        });
        list.innerHTML = html;

        list.querySelectorAll('.edit-item-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const action = btn.dataset.action;
                const type = btn.dataset.type;
                const index = parseInt(btn.dataset.index, 10);
                if (action === 'edit') {
                    if (type === 'link') openModal('link', data.links[index].id);
                    else openModal('project', data.projects[index].id);
                } else if (action === 'delete') {
                    if (type === 'link') {
                        data.links.splice(index, 1);
                    } else {
                        data.projects.splice(index, 1);
                    }
                    saveData();
                    render();
                } else if (action === 'move-up') {
                    if (index > 0) {
                        if (type === 'link') {
                            var tmp = data.links[index];
                            data.links[index] = data.links[index - 1];
                            data.links[index - 1] = tmp;
                        } else {
                            var tmp = data.projects[index];
                            data.projects[index] = data.projects[index - 1];
                            data.projects[index - 1] = tmp;
                        }
                        saveData();
                        renderEditPanel();
                        renderLinks();
                        renderProjects();
                        renderSocial();
                    }
                } else if (action === 'move-down') {
                    var arr = type === 'link' ? data.links : data.projects;
                    if (index < arr.length - 1) {
                        if (type === 'link') {
                            var tmp = data.links[index];
                            data.links[index] = data.links[index + 1];
                            data.links[index + 1] = tmp;
                        } else {
                            var tmp = data.projects[index];
                            data.projects[index] = data.projects[index + 1];
                            data.projects[index + 1] = tmp;
                        }
                        saveData();
                        renderEditPanel();
                        renderLinks();
                        renderProjects();
                        renderSocial();
                    }
                }
            });
        });
    }

    function renderEditProjects() {
        const list = document.getElementById('editProjectsList');
        if (!data.projects.length) {
            list.innerHTML = '<p style="color:var(--text-secondary);font-size:0.85rem;padding:8px 0;">' + t('editor.noProjects') + '</p>';
            return;
        }
        let html = '';
        data.projects.forEach(function (proj, i) {
            html += '<div class="edit-item">';
            html += '<span class="edit-item-icon">' + ICONS.code + '</span>';
            html += '<div class="edit-item-info"><div class="edit-item-title">' + escapeHtml(proj.title) + '</div><div class="edit-item-url">' + escapeHtml(proj.url) + '</div></div>';
            html += '<div class="edit-item-actions">';
            html += '<button class="edit-item-btn" data-action="move-up" data-index="' + i + '" data-type="project" title="Вверх"><svg viewBox="0 0 24 24"><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg></button>';
            html += '<button class="edit-item-btn" data-action="move-down" data-index="' + i + '" data-type="project" title="Вниз"><svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg></button>';
            html += '<button class="edit-item-btn" data-action="edit" data-index="' + i + '" data-type="project" title="Изменить"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>';
            html += '<button class="edit-item-btn danger" data-action="delete" data-index="' + i + '" data-type="project" title="Удалить"><svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>';
            html += '</div></div>';
        });
        list.innerHTML = html;
    }

    function openModal(type, id) {
        modalMode = type;
        modalEditId = id || null;
        var item = null;
        if (id) {
            var arr = type === 'link' ? data.links : data.projects;
            item = arr.find(function (x) { return x.id === id; });
        }
        document.getElementById('modalTitle').textContent = id ? t('modal.edit') : (type === 'link' ? t('modal.addLink') : t('modal.addProject'));
        document.getElementById('modalItemTitle').value = item ? item.title : '';
        document.getElementById('modalItemUrl').value = item ? item.url : '';
        document.getElementById('modalItemDesc').value = item ? (item.desc || '') : '';
        document.getElementById('modalDescField').style.display = type === 'project' ? 'block' : 'none';
        document.getElementById('modalIconField').style.display = type === 'link' ? 'block' : 'none';
        document.getElementById('modalDeleteBtn').style.display = id ? 'block' : 'none';
        renderIconPicker(item ? item.icon : 'link');
        document.getElementById('editModal').classList.add('open');
        document.getElementById('overlay').classList.add('active');
    }

    function closeModal() {
        document.getElementById('editModal').classList.remove('open');
        if (!document.getElementById('editorPanel').classList.contains('open') &&
            !document.getElementById('bgPicker').classList.contains('open')) {
            document.getElementById('overlay').classList.remove('active');
        }
    }

    function renderIconPicker(selected) {
        const picker = document.getElementById('iconPicker');
        let html = '';
        ICON_LIST.forEach(function (key) {
            html += '<button class="icon-picker-option' + (key === selected ? ' active' : '') + '" data-icon="' + key + '">' + ICONS[key] + '</button>';
        });
        picker.innerHTML = html;
        picker.querySelectorAll('.icon-picker-option').forEach(function (opt) {
            opt.addEventListener('click', function () {
                picker.querySelector('.active') && picker.querySelector('.active').classList.remove('active');
                opt.classList.add('active');
            });
        });
    }

    function getSelectedIcon() {
        var active = document.getElementById('iconPicker').querySelector('.active');
        return active ? active.dataset.icon : 'link';
    }

    function escapeHtml(str) {
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }

    function escapeAttr(str) {
        return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function encodeAttr(str) {
        var s = String(str || '').trim();
        if (s && !/^(https?:\/\/|mailto:|tel:|\/|#|\?)/i.test(s)) {
            return '#';
        }
        return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    // Theme
    function getPreferredTheme() {
        var stored = localStorage.getItem(THEME_KEY);
        if (stored) return stored;
        return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(THEME_KEY, theme);
        updateThemeColor();
    }

    function updateThemeColor() {
        var theme = document.documentElement.getAttribute('data-theme');
        var meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) return;
        var colors = { dark: '#0d0d0f', dim: '#1a1b1e', light: '#fafafa' };
        meta.content = colors[theme] || colors.dark;
    }

    // Background
    function applyBackground(id) {
        var bg = BACKGROUNDS.find(function (b) { return b.id === id; });
        if (!bg) bg = BACKGROUNDS[0];
        document.body.style.background = bg.css;
        document.body.style.backgroundAttachment = 'fixed';
        document.body.style.backgroundSize = 'cover';
        localStorage.setItem(BG_KEY, bg.id);
        renderBgPicker(bg.id);
        updateThemeColor();
    }

    function renderBgPicker(activeId) {
        var grid = document.getElementById('bgGrid');
        var html = '';
        BACKGROUNDS.forEach(function (bg) {
            html += '<div class="bg-option' + (bg.id === activeId ? ' active' : '') + '" data-id="' + bg.id + '" style="background:' + bg.css + '"><span class="bg-option-label">' + bgName(bg.id) + '</span></div>';
        });
        grid.innerHTML = html;
        grid.querySelectorAll('.bg-option').forEach(function (opt) {
            opt.addEventListener('click', function () {
                applyBackground(opt.dataset.id);
            });
        });
    }

    // Language
    function applyLang(lang) {
        currentLang = lang;
        localStorage.setItem(LANG_KEY, lang);
        document.documentElement.setAttribute('lang', lang);
        var btn = document.getElementById('langToggle');
        if (btn) btn.textContent = t('lang.label');
        applyStaticTranslations();
        render();
    }

    function applyStaticTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            el.textContent = t(key);
        });
        document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-title');
            el.setAttribute('title', t(key));
        });
        document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-label');
            el.setAttribute('aria-label', t(key));
        });
    }

    // Palette
    function applyPalette(id) {
        var vars = PALETTE_VARS[id];
        if (!vars) {
            vars = PALETTE_VARS['default'];
            id = 'default';
        }
        var root = document.documentElement;
        root.style.setProperty('--accent', vars.accent);
        root.style.setProperty('--accent-hover', vars['accent-hover']);
        root.style.setProperty('--accent-glow', vars['accent-glow']);
        localStorage.setItem(PALETTE_KEY, id);
        renderPalette(id);
    }

    function renderPalette(activeId) {
        var picker = document.getElementById('palettePicker');
        if (!picker) return;
        var html = '';
        PALETTES.forEach(function (p) {
            html += '<div class="palette-option' + (p.id === activeId ? ' active' : '') + '" data-id="' + p.id + '" title="' + pName(p.id) + '"><div class="palette-option-inner" style="background:' + p.color + '"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></div></div>';
        });
        picker.innerHTML = html;
        picker.querySelectorAll('.palette-option').forEach(function (opt) {
            opt.addEventListener('click', function () {
                applyPalette(opt.dataset.id);
            });
        });
    }

    // Particles
    function initParticles() {
        var canvas = document.getElementById('particles');
        if (!canvas) return;
        var ctx = canvas.getContext('2d');
        var particles = [];
        var mouse = { x: -1000, y: -1000 };
        var w, h;

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resize);
        resize();

        var count = Math.min(60, Math.floor((w * h) / 20000));

        function createParticle() {
            var theme = document.documentElement.getAttribute('data-theme') || 'dark';
            var opacity = (theme === 'dark' || theme === 'dim') ? 0.3 : 0.15;
            return {
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                r: Math.random() * 2 + 1,
                opacity: opacity * (Math.random() * 0.5 + 0.5),
                baseOpacity: opacity * (Math.random() * 0.5 + 0.5),
            };
        }

        for (var i = 0; i < count; i++) {
            particles.push(createParticle());
        }

        function animate() {
            ctx.clearRect(0, 0, w, h);
            var theme = document.documentElement.getAttribute('data-theme');
            var isDark = theme === 'dark' || theme === 'dim';
            var color = isDark ? '255,255,255' : '100,100,120';

            particles.forEach(function (p) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0) p.x = w;
                if (p.x > w) p.x = 0;
                if (p.y < 0) p.y = h;
                if (p.y > h) p.y = 0;

                var dx = mouse.x - p.x;
                var dy = mouse.y - p.y;
                var dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    var force = (120 - dist) / 120;
                    p.vx -= (dx / dist) * force * 0.02;
                    p.vy -= (dy / dist) * force * 0.02;
                }

                p.vx *= 0.99;
                p.vy *= 0.99;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(' + color + ',' + p.opacity + ')';
                ctx.fill();
            });

            ctx.strokeStyle = 'rgba(' + color + ',0.05)';
            ctx.lineWidth = 1;
            for (var i = 0; i < particles.length; i++) {
                for (var j = i + 1; j < particles.length; j++) {
                    var dx = particles[i].x - particles[j].x;
                    var dy = particles[i].y - particles[j].y;
                    var dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animate);
        }

        document.addEventListener('mousemove', function (e) {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        document.addEventListener('touchmove', function (e) {
            if (e.touches.length) {
                mouse.x = e.touches[0].clientX;
                mouse.y = e.touches[0].clientY;
            }
        }, { passive: true });

        animate();

        var resizeObserver = new ResizeObserver(function () {
            resize();
            particles = [];
            for (var i = 0; i < count; i++) {
                particles.push(createParticle());
            }
        });
        resizeObserver.observe(document.body);
    }

    // Parallax
    function initParallax() {
        var layers = document.querySelectorAll('.profile, .footer');
        document.addEventListener('mousemove', function (e) {
            var x = (e.clientX / window.innerWidth - 0.5) * 2;
            var y = (e.clientY / window.innerHeight - 0.5) * 2;
            layers.forEach(function (el, i) {
                var depth = 0.8 + i * 0.2;
                var moveX = (x * depth * 2).toFixed(1);
                var moveY = (y * depth * 2).toFixed(1);
                el.style.transform = 'translate(' + moveX + 'px, ' + moveY + 'px)';
            });
        });
    }

    // Share
    function initShare() {
        document.getElementById('shareBtn').addEventListener('click', function () {
            var shareData = {
                title: data.profile.name + ' | Портфолио',
                text: data.profile.bio,
                url: window.location.href,
            };
            if (navigator.share) {
                navigator.share(shareData).catch(function () {});
            } else {
                navigator.clipboard.writeText(window.location.href).then(function () {
                    var btn = document.getElementById('shareBtn');
                    btn.style.borderColor = 'var(--accent)';
                    setTimeout(function () { btn.style.borderColor = ''; }, 1500);
                });
            }
        });
    }

    // Editor panel
    function toggleEditor() {
        var panel = document.getElementById('editorPanel');
        var overlay = document.getElementById('overlay');
        var bgPicker = document.getElementById('bgPicker');
        var isOpen = panel.classList.contains('open');
        panel.classList.toggle('open');
        if (isOpen) {
            if (!bgPicker.classList.contains('open')) overlay.classList.remove('active');
            releaseTrap(panel);
        } else {
            bgPicker.classList.remove('open');
            overlay.classList.add('active');
            trapFocus(panel);
        }
        if (panel.classList.contains('open')) renderEditPanel();
    }

    function toggleBgPicker() {
        var picker = document.getElementById('bgPicker');
        var overlay = document.getElementById('overlay');
        var editorPanel = document.getElementById('editorPanel');
        var isOpen = picker.classList.contains('open');
        picker.classList.toggle('open');
        if (isOpen) {
            if (!editorPanel.classList.contains('open')) overlay.classList.remove('active');
            releaseTrap(picker);
        } else {
            editorPanel.classList.remove('open');
            overlay.classList.add('active');
            trapFocus(picker);
        }
    }

    // Tilt 3D
    function initTilt() {
        var lastCard = null;

        document.addEventListener('mousemove', function (e) {
            var card = e.target.closest('.link-card');

            if (lastCard && lastCard !== card) {
                lastCard.style.setProperty('--tilt-x', '0deg');
                lastCard.style.setProperty('--tilt-y', '0deg');
                lastCard = null;
            }

            if (!card || !card.classList.contains('visible')) return;

            var rect = card.getBoundingClientRect();
            var x = e.clientX - rect.left;
            var y = e.clientY - rect.top;
            var tiltX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
            var tiltY = ((x - rect.width / 2) / (rect.width / 2)) * 6;

            card.style.setProperty('--tilt-x', tiltX.toFixed(1) + 'deg');
            card.style.setProperty('--tilt-y', tiltY.toFixed(1) + 'deg');
            lastCard = card;
        });

        document.getElementById('app').addEventListener('mouseleave', function () {
            if (lastCard) {
                lastCard.style.setProperty('--tilt-x', '0deg');
                lastCard.style.setProperty('--tilt-y', '0deg');
                lastCard = null;
            }
        });

        document.addEventListener('touchmove', function (e) {
            if (!e.touches.length) return;
            var touch = e.touches[0];
            var el = document.elementFromPoint(touch.clientX, touch.clientY);
            var card = el ? el.closest('.link-card') : null;
            if (!card || !card.classList.contains('visible')) return;
            var rect = card.getBoundingClientRect();
            var x = touch.clientX - rect.left;
            var y = touch.clientY - rect.top;
            var tiltX = ((y - rect.height / 2) / (rect.height / 2)) * -4;
            var tiltY = ((x - rect.width / 2) / (rect.width / 2)) * 4;
            card.style.setProperty('--tilt-x', tiltX.toFixed(1) + 'deg');
            card.style.setProperty('--tilt-y', tiltY.toFixed(1) + 'deg');
        }, { passive: true });
    }

    // Confetti
    function initConfetti() {
        var canvas = document.getElementById('confetti-canvas');
        if (!canvas) return;
        var ctx = canvas.getContext('2d');
        var particles = [];
        var animId = null;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        function burst(x, y) {
            var colors = ['#7c5cfc', '#e040a0', '#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#8b5cf6'];
            for (var i = 0; i < 60; i++) {
                var angle = Math.random() * Math.PI * 2;
                var speed = Math.random() * 6 + 2;
                var color = colors[Math.floor(Math.random() * colors.length)];
                particles.push({
                    x: x,
                    y: y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 2,
                    r: Math.random() * 4 + 2,
                    color: color,
                    life: 1,
                    decay: Math.random() * 0.02 + 0.01,
                    gravity: 0.08,
                    rotation: Math.random() * 360,
                    rotSpeed: (Math.random() - 0.5) * 10,
                });
            }
            if (!animId) animate();
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            var alive = false;
            for (var i = particles.length - 1; i >= 0; i--) {
                var p = particles[i];
                p.x += p.vx;
                p.vy += p.gravity;
                p.y += p.vy;
                p.vx *= 0.99;
                p.life -= p.decay;
                p.rotation += p.rotSpeed;
                if (p.life <= 0) {
                    particles.splice(i, 1);
                    continue;
                }
                alive = true;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation * Math.PI / 180);
                ctx.globalAlpha = Math.max(0, p.life);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.5);
                ctx.restore();
            }
            if (alive) {
                animId = requestAnimationFrame(animate);
            } else {
                animId = null;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        return { burst: burst };
    }

    // Init
    function init() {
        // Theme
        var theme = getPreferredTheme();
        applyTheme(theme);

        // Background
        var savedBg = localStorage.getItem(BG_KEY);
        if (savedBg) {
            var bg = BACKGROUNDS.find(function (b) { return b.id === savedBg; });
            if (bg && bg.theme === theme) {
                applyBackground(savedBg);
            } else {
                var fallback = BACKGROUNDS.find(function (b) { return b.theme === theme; });
                applyBackground(fallback ? fallback.id : BACKGROUNDS[0].id);
            }
        } else {
            var fallback = BACKGROUNDS.find(function (b) { return b.theme === theme; });
            applyBackground(fallback ? fallback.id : BACKGROUNDS[0].id);
        }

        // Render
        render();

        // Click tracking (event delegation)
        var confetti = initConfetti();
        document.getElementById('app').addEventListener('click', function (e) {
            var card = e.target.closest('.link-card');
            if (!card) return;
            var id = card.dataset.id;
            if (!id) return;
            if (card.closest('#linksContainer')) {
                var link = data.links.find(function (l) { return l.id === id; });
                if (link && link.url && link.url !== '#') {
                    link.clicks = (link.clicks || 0) + 1;
                    saveData();
                    updateClickBadges();
                }
            } else if (card.closest('#projectsContainer')) {
                var proj = data.projects.find(function (p) { return p.id === id; });
                if (proj && proj.url && proj.url !== '#') {
                    proj.clicks = (proj.clicks || 0) + 1;
                    saveData();
                }
            } else if (card.closest('#contactSection')) {
                if (data.profile.email && data.profile.email !== 'email@example.com') {
                    data.profile._emailClicks = (data.profile._emailClicks || 0) + 1;
                    saveData();
                }
            }
            confetti.burst(e.clientX, e.clientY);
        });

        // Particles
        initParticles();

        // Parallax
        initParallax();

        // Tilt 3D
        initTilt();

        // Share
        initShare();

        // Theme toggle (cycle: dark -> dim -> light -> dark)
        document.getElementById('themeToggle').addEventListener('click', function () {
            var current = document.documentElement.getAttribute('data-theme');
            var order = ['dark', 'dim', 'light'];
            var idx = order.indexOf(current);
            var next = order[(idx + 1) % order.length];
            applyTheme(next);
            var curBg = localStorage.getItem(BG_KEY);
            var bgObj = BACKGROUNDS.find(function (b) { return b.id === curBg; });
            if (bgObj && bgObj.theme !== next) {
                var fallback = BACKGROUNDS.filter(function (b) { return b.theme === next; });
                if (fallback.length) applyBackground(fallback[0].id);
            }
        });

        // System theme changes
        window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function (e) {
            if (!localStorage.getItem(THEME_KEY)) {
                applyTheme(e.matches ? 'light' : 'dark');
            }
        });

        // Editor toggle
        document.getElementById('editorToggle').addEventListener('click', toggleEditor);
        document.getElementById('panelClose').addEventListener('click', toggleEditor);

        // Background toggle
        document.getElementById('bgToggle').addEventListener('click', toggleBgPicker);
        document.getElementById('bgClose').addEventListener('click', toggleBgPicker);

        // Language toggle
        var savedLang = localStorage.getItem(LANG_KEY) || 'en';
        applyLang(savedLang);
        document.getElementById('langToggle').addEventListener('click', function () {
            applyLang(currentLang === 'ru' ? 'en' : 'ru');
        });

        // Background animation toggle
        var bgAnimateCheckbox = document.getElementById('bgAnimateToggle');
        var bgAnimKey = 'linktree-bg-anim';
        if (localStorage.getItem(bgAnimKey) === 'true') {
            document.body.classList.add('bg-animated');
            bgAnimateCheckbox.checked = true;
        }
        bgAnimateCheckbox.addEventListener('change', function () {
            document.body.classList.toggle('bg-animated', bgAnimateCheckbox.checked);
            localStorage.setItem(bgAnimKey, bgAnimateCheckbox.checked);
        });

        // Palette
        var savedPalette = localStorage.getItem(PALETTE_KEY);
        applyPalette(savedPalette || 'default');

        // Gradient text toggle
        var gradientToggle = document.getElementById('gradientTextToggle');
        var nameEl = document.getElementById('profileName');
        if (localStorage.getItem(GRADIENT_KEY) === 'true') {
            nameEl.classList.add('gradient-text');
            gradientToggle.checked = true;
        }
        gradientToggle.addEventListener('change', function () {
            nameEl.classList.toggle('gradient-text', gradientToggle.checked);
            localStorage.setItem(GRADIENT_KEY, gradientToggle.checked);
        });

        // Glass toggle
        var glassToggleCheckbox = document.getElementById('glassToggle');
        if (localStorage.getItem(GLASS_KEY) === 'true') {
            document.documentElement.setAttribute('data-glass', 'true');
            glassToggleCheckbox.checked = true;
        }
        glassToggleCheckbox.addEventListener('change', function () {
            document.documentElement.setAttribute('data-glass', glassToggleCheckbox.checked ? 'true' : 'false');
            localStorage.setItem(GLASS_KEY, glassToggleCheckbox.checked);
        });

        // Scroll to top
        var scrollBtn = document.getElementById('scrollTop');
        window.addEventListener('scroll', function () {
            scrollBtn.classList.toggle('visible', window.scrollY > 300);
        });
        scrollBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Preloader hide
        setTimeout(function () {
            document.getElementById('preloader').classList.add('hidden');
        }, 500);

        // Overlay close
        document.getElementById('overlay').addEventListener('click', function () {
            document.getElementById('editorPanel').classList.remove('open');
            document.getElementById('bgPicker').classList.remove('open');
            document.getElementById('editModal').classList.remove('open');
            document.getElementById('overlay').classList.remove('active');
        });

        // Save profile
        document.getElementById('saveProfileBtn').addEventListener('click', function () {
            data.profile.avatar = document.getElementById('editAvatar').value || DEFAULT_DATA.profile.avatar;
            data.profile.name = document.getElementById('editName').value || DEFAULT_DATA.profile.name;
            data.profile.title = document.getElementById('editTitle').value || DEFAULT_DATA.profile.title;
            data.profile.bio = document.getElementById('editBio').value || DEFAULT_DATA.profile.bio;
            data.profile.email = document.getElementById('editEmail').value || DEFAULT_DATA.profile.email;
            saveData();
            render();
        });

        // Add link
        document.getElementById('addLinkBtn').addEventListener('click', function () {
            openModal('link', null);
        });

        // Add project
        document.getElementById('addProjectBtn').addEventListener('click', function () {
            openModal('project', null);
        });

        // Modal buttons
        document.getElementById('modalSaveBtn').addEventListener('click', function () {
            var title = document.getElementById('modalItemTitle').value.trim();
            var url = document.getElementById('modalItemUrl').value.trim();
            if (!title) return;
            if (modalMode === 'link') {
                var icon = getSelectedIcon();
                if (modalEditId) {
                    var existing = data.links.find(function (l) { return l.id === modalEditId; });
                    if (existing) {
                        existing.title = title;
                        existing.url = url || '#';
                        existing.icon = icon;
                    }
                } else {
                    data.links.push({
                        id: genId(),
                        title: title,
                        url: url || '#',
                        icon: icon,
                        clicks: 0,
                    });
                }
            } else {
                var desc = document.getElementById('modalItemDesc').value.trim();
                if (modalEditId) {
                    var existing = data.projects.find(function (p) { return p.id === modalEditId; });
                    if (existing) {
                        existing.title = title;
                        existing.url = url || '#';
                        existing.desc = desc;
                    }
                } else {
                    data.projects.push({
                        id: genId(),
                        title: title,
                        url: url || '#',
                        desc: desc,
                        clicks: 0,
                    });
                }
            }
            saveData();
            closeModal();
            render();
        });

        document.getElementById('modalCancelBtn').addEventListener('click', closeModal);
        document.getElementById('modalClose').addEventListener('click', closeModal);

        document.getElementById('modalDeleteBtn').addEventListener('click', function () {
            if (!modalEditId) return;
            if (!confirm(t('modal.confirmDelete'))) return;
            if (modalMode === 'link') {
                data.links = data.links.filter(function (l) { return l.id !== modalEditId; });
            } else {
                data.projects = data.projects.filter(function (p) { return p.id !== modalEditId; });
            }
            saveData();
            closeModal();
            render();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                if (document.getElementById('editModal').classList.contains('open')) {
                    closeModal();
                } else if (document.getElementById('editorPanel').classList.contains('open')) {
                    toggleEditor();
                } else if (document.getElementById('bgPicker').classList.contains('open')) {
                    toggleBgPicker();
                }
            }
        });
    }

    document.addEventListener('DOMContentLoaded', init);
})();
