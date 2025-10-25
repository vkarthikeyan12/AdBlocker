document.getElementById('activate').addEventListener('click', async () => {
    const fontSize = parseInt(document.getElementById('fontSize').value);
    const fontFamily = document.getElementById('fontFamily').value;
    const nightMode = document.getElementById('nightMode').checked;

    const options = { fontSize, fontFamily, nightMode };

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (opts) => {
            // Extract text content safely
            let mainContent = document.querySelector('article');
            if (!mainContent) {
                const allDivs = Array.from(document.querySelectorAll('div, section, main'));
                allDivs.sort((a, b) => b.innerText.length - a.innerText.length);
                mainContent = allDivs[0] || document.body;
            }

            const textContent = mainContent.innerText;

            // Clear body and create readable container
            document.body.innerHTML = '';
            const container = document.createElement('div');
            container.style.maxWidth = '700px';
            container.style.margin = '40px auto';
            container.style.fontSize = opts.fontSize + 'px';
            container.style.lineHeight = '1.8';
            container.style.fontFamily = opts.fontFamily;
            container.style.transition = 'opacity 0.5s ease';
            container.style.opacity = 0;
            container.style.whiteSpace = 'pre-wrap'; // preserve line breaks

            if (opts.nightMode) {
                container.style.backgroundColor = '#1e1e1e';
                container.style.color = '#f5f5f5';
                document.body.style.backgroundColor = '#1e1e1e';
            } else {
                container.style.backgroundColor = '#fff';
                container.style.color = '#111';
                document.body.style.backgroundColor = '#fff';
            }

            container.innerText = textContent;
            document.body.appendChild(container);

            setTimeout(() => { container.style.opacity = 1; }, 50);
        },
        args: [options]
    });
});
