let posts = [
    {
        id: 1,
        title: "Getting Started with HTML",
        date: "Feb 10, 2026",
        content: "HTML is the foundation of web development. It structures the content of web pages.",
        lang: "html"
    },
    {
        id: 2,
        title: "Mastering CSS Layouts",
        date: "Feb 15, 2026",
        content: "CSS helps you design beautiful layouts using Flexbox and Grid systems.",
        lang: "css"
    },
    {
        id: 3,
        title: "JavaScript for Beginners",
        date: "Feb 19, 2026",
        content: "JavaScript adds interactivity to your website and makes it dynamic.",
        lang: "javascript"
    },
    {
        id: 4,
        title: "C",
        date: "Feb 20, 2026",
        content: "C remains a systems-level language used for performance-critical software. This example demonstrates a minimal, professional C program structure and clear comments.",
        lang: "c",
        code: "#include <stdio.h>\n\n/* Entry point */\nint main(void) {\n    // Print greeting to standard output\n    printf(\"Hello, World!\\n\");\n    return 0;\n}"
    },
    {
        id: 5,
        title: "Java",
        date: "Feb 20, 2026",
        content: "Java is widely used in enterprise applications. This example shows idiomatic class structure, main method, and a clear single-responsibility example.",
        lang: "java",
        code: "public class HelloWorld {\n    public static void main(String[] args) {\n        // Print a standard greeting\n        System.out.println(\"Hello, World!\");\n    }\n}"
    },
    {
        id: 6,
        title: "Python",
        date: "Feb 20, 2026",
        content: "Python is popular for scripting and rapid prototyping. This example follows readability and shows a simple function-based approach.",
        lang: "python",
        code: "def main():\n    \"\"\"Print a greeting in a small, testable function.\"\"\"\n    print(\"Hello, World!\")\n\nif __name__ == '__main__':\n    main()"
    }
];

const postsContainer = document.getElementById("postsContainer");

// Keep track of current language filter
let currentLang = 'all';

function renderPosts(filteredPosts = posts){
    postsContainer.innerHTML = "";
    filteredPosts.forEach(post => {
        const card = document.createElement("div");
        card.className = "post-card";
        card.dataset.lang = post.lang || '';
        const excerpt = post.content ? post.content.substring(0,120) : (post.code ? post.code.split('\n')[0] : '');
        const langLabel = post.lang ? post.lang.toUpperCase() : '';
        card.innerHTML = `
            <h3>${post.title} <span class="lang-badge lang-${post.lang}">${langLabel}</span></h3>
            <p>${post.date}</p>
            <p>${excerpt}...</p>
        `;
        card.onclick = () => openModal(post);
        postsContainer.appendChild(card);
    });
}

function searchPosts(){
    const query = document.getElementById("searchInput").value.toLowerCase();
    const filtered = posts.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query)
    );
    renderPosts(filtered);
}

function openModal(post){
    document.getElementById("modalTitle").textContent = post.title;
    document.getElementById("modalDate").textContent = post.date;
    document.getElementById("modalContent").textContent = post.content || '';
    const codeWrapper = document.getElementById('codeWrapper');
    const modalCode = document.getElementById('modalCode');
    if(post.code){
        codeWrapper.style.display = 'block';
        modalCode.textContent = post.code;
        // Set language class for highlight.js
        modalCode.className = '';
        if(post.lang) modalCode.classList.add('language-' + (post.lang === 'javascript' ? 'javascript' : post.lang));
        // Highlight (if hljs loaded)
        try{ if(window.hljs) hljs.highlightElement(modalCode); }catch(e){}
    } else {
        codeWrapper.style.display = 'none';
        modalCode.textContent = '';
    }
    document.getElementById("modal").style.display = "flex";
}

function closeModal(){
    document.getElementById("modal").style.display = "none";
}

renderPosts();

function filterByLanguage(lang){
    currentLang = lang;
    const buttons = document.querySelectorAll('.lang-nav button');
    buttons.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    if(lang === 'all') renderPosts();
    else renderPosts(posts.filter(p => p.lang === lang));
}

function copyCode(){
    const modalCode = document.getElementById('modalCode');
    if(!modalCode) return;
    const text = modalCode.textContent;
    navigator.clipboard.writeText(text).then(()=>{
        const btn = document.getElementById('copyBtn');
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(()=> btn.textContent = orig, 1200);
    }).catch(()=>{
        alert('Copy failed.');
    });
}
