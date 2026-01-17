async function initApp() {
    await auth.init();
    
    if (!auth.isAuthenticated()) {
        router.showLoginPage();
    } else {
        router.route();
    }

    Animations.init();
}

document.addEventListener('DOMContentLoaded', initApp);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
