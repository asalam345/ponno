(async function() {
    // 1. Define the order of scripts
    const scriptQueue = [
        // Priority Components
        "js/components/header.js",
        "js/components/footer.js",
        
        // Dependencies
        "js/vendor/jquery-1.12.0.min.js",
        "js/popper.min.js",
        "js/bootstrap.min.js",
        
        // Plugins & Logic
        "js/plugins.js",
        "js/ajax-mail.js",
        "js/main.js"
    ];

    // 2. Function to create and inject the script
    const injectScript = (src) => {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.async = false; // Ensures they execute in order in all browsers
            
            script.onload = () => {
                console.log(`Loaded: ${src}`);
                resolve();
            };
            
            script.onerror = () => reject(new Error(`Failed to load: ${src}`));
            
            // Append to the end of the body (Footer)
            document.body.appendChild(script);
        });
    };

    // 3. Run the sequence
    for (const src of scriptQueue) {
        try {
            await injectScript(src);
        } catch (err) {
            console.error(err);
            // Optional: break; // Stop loading if a critical dependency fails
        }
    }
})();