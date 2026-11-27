// ================= REGISTER =================
async function register() {
    
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            password
        })
    });

    const data = await response.json();
    document.getElementById("message").innerText = data.message;
    if (response.ok) {
    alert("Register Successful");
    window.location.href = "login.html";
}
}


// ================= LOGIN =================
async function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    });

    const data = await response.json();

    if (data.token) {
        localStorage.setItem("token", data.token);
        alert("Login Successful");
        window.location.href = "index.html";
    } else {
        document.getElementById("loginMessage").innerText = data.message;
    }
}

// ================= CREATE BLOG =================
async function createBlog() {

    const token = localStorage.getItem("token");

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;
    const author = document.getElementById("author").value;

    const response = await fetch("http://localhost:5000/api/blog/create", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
            title,
            content,
            author
        })
    });

    const data = await response.json();

    alert(data.message);

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    document.getElementById("author").value = "";
    await getBlogs();
    
}
// ================= GET BLOGS =================
async function getBlogs() {

    const response = await fetch("http://localhost:5000/api/blog");
    const blogs = await response.json();

    let output = "";

    for (const blog of blogs) {

        const comments = await getComments(blog._id);

        output += `
        <div class="blog-card">

            <h3>${blog.title}</h3>

            <p>${blog.content}</p>

            <p><strong>Author :</strong> ${blog.author}</p>

            <h4>Comments</h4>

            ${comments}

            <textarea id="comment-${blog._id}" placeholder="Write your comment"></textarea>

            <button onclick="addComment('${blog._id}')">
                Add Comment
            </button>

            <br><br>

            <button onclick="editBlog('${blog._id}','${blog.title}','${blog.content}','${blog.author}')">
                Edit
            </button>

            <button onclick="deleteBlog('${blog._id}')">
                Delete
            </button>

        </div>
        `;
    }

    document.getElementById("blogs").innerHTML = output;
}


// ================= GET COMMENTS =================
async function getComments(blogId) {

    const response = await fetch(`http://localhost:5000/api/comments/${blogId}`);

    const comments = await response.json();

    let output = "";

    comments.forEach(c => {

        output += `
            <p><b>${c.user}</b> : ${c.comment}</p>
        `;

    });

    return output;
}
// ================= DELETE BLOG =================
async function deleteBlog(id) {

    const token = localStorage.getItem("token");

    const response = await fetch(`http://localhost:5000/api/blog/delete/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await response.json();

    alert(data.message);
    await getBlogs();

    
}

// ================= EDIT BLOG =================
function editBlog(id, title, content, author) {

    document.getElementById("editId").value = id;
    document.getElementById("editTitle").value = title;
    document.getElementById("editContent").value = content;
    document.getElementById("editAuthor").value = author;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ================= UPDATE BLOG =================
async function updateBlog() {

    const token = localStorage.getItem("token");

    const id = document.getElementById("editId").value;
    const title = document.getElementById("editTitle").value;
    const content = document.getElementById("editContent").value;
    const author = document.getElementById("editAuthor").value;

    const response = await fetch(`http://localhost:5000/api/blog/update/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },

        body: JSON.stringify({
            title,
            content,
            author
        })

    });

    const data = await response.json();

    alert(data.message);

    document.getElementById("editId").value = "";
    document.getElementById("editTitle").value = "";
    document.getElementById("editContent").value = "";
    document.getElementById("editAuthor").value = "";

    await getBlogs();

}
// ================= ADD COMMENT =================
async function addComment(blogId) {

    const comment = document.getElementById(`comment-${blogId}`).value;

    if (comment.trim() === "") {
        alert("Please enter a comment");
        return;
    }

    const response = await fetch("http://localhost:5000/api/comments/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            blogId: blogId,
            user: "Farhana",
            comment: comment
        })
    });

    const data = await response.json();

    alert(data.message);

    document.getElementById(`comment-${blogId}`).value = "";

    getBlogs();
}
// ================= LOAD BLOGS =================
getBlogs();