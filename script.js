let posts = [
{title:"SYSTEM ONLINE",content:"Cyber node connection established. Blog network active."},
{title:"USER LOG ENTRY",content:"Experimenting with futuristic UI design and cyber themes."},
{title:"DATA STREAM",content:"Learning, creating, improving. Every day stronger."},
{title:"THANK YOU",content:"You are now connected to the network. Stay cyber."}
];

if(localStorage.cyberPosts){
  posts = JSON.parse(localStorage.cyberPosts);
}

function showForm(){
  document.getElementById("formBox").style.display="block";
}

function hideForm(){
  document.getElementById("formBox").style.display="none";
}

function saveBlog(){
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;

  if(title=="" || content==""){
    alert("Enter all data");
    return;
  }

  posts.push({title,content});
  localStorage.cyberPosts = JSON.stringify(posts);

  displayBlogs();
  hideForm();

  document.getElementById("title").value="";
  document.getElementById("content").value="";
}

function displayBlogs(){
  let html="";
  posts.forEach(post=>{
    html+=`
      <div class="blog anim">
        <h2>${post.title}</h2>
        <p>${post.content}</p>
      </div>
    `;
  })
  document.getElementById("posts").innerHTML=html;
}

displayBlogs();

function toggleMode(){
  let body=document.body;

  if(body.classList.contains("cyber")){
    body.classList.remove("cyber");
    body.classList.add("light");
  }else{
    body.classList.remove("light");
    body.classList.add("cyber");
  }
}