// Each guided lab begins with its own example workspace.
const lessons = [
["Shell navigation","Navigate the shell","Find your bearings in a physical design workspace.","A shell reads commands you type. Its working directory is the folder where commands start looking for files. Imagine a project with separate folders for reports and scripts. Check where you are, list its contents, then enter the reports folder.",[
["pwd","Print the full path of your current folder.","Print your current working directory.","/home/learner/chip"],
["ls","List the names in the current folder.","List the contents of the project folder.","reports  scripts"],
["cd reports","Move into the reports folder.","Enter the reports folder.",""],
["pwd","Check the path after moving.","Confirm that your path now ends in reports.","/home/learner/chip/reports"]]],
["Create files","Create a workspace","Set up a place to keep reports from a design run.","A directory groups related files. mkdir creates one, and touch creates an empty file if the name is new. A slash joins the directory name and the file name into a path.",[
["mkdir run1","Create a directory named run1.","Create the run1 directory.",""],
["touch run1/timing.rpt","Create an empty report inside run1.","Create timing.rpt inside run1.",""],
["ls run1","List a folder without changing into it.","Check what is inside run1.","timing.rpt"]]],
["Edit and read","Write a timing note","Put text into a report and read it back.","echo prints text. The shell can redirect that text into a file. A single > replaces the file contents, while >> adds a new line at the end. On your workstation you can also open a file in nano for interactive editing.",[
['echo "Setup check" > timing.rpt',"Write the first line, replacing any prior contents.","Write Setup check into timing.rpt.", ""],
['echo "slack 0.05 ns" >> timing.rpt',"Append a measurement.","Append slack 0.05 ns to the report.",""],
["cat timing.rpt","Print the complete file.","Read both lines.","Setup check\nslack 0.05 ns"]]],
["Find files","Locate your reports","Search through nested run directories by file name.","find walks the directory tree. A dot starts the search here. Use -type f for regular files and -name to match names. Quote a wildcard so the shell passes the pattern to find.",[
["find . -type f -name 'timing.rpt'","Match an exact file name.","Locate every timing.rpt in this project.","./run1/timing.rpt\n./run2/timing.rpt"],
["find . -type f -name '*.rpt'","Match all files ending in .rpt.","Expand the search to all report files.","./run1/timing.rpt\n./run2/timing.rpt\n./run2/area.rpt"]]],
["Ownership & access","Control file access","Read permission bits and share a report with a teammate.","In ls -l, the first character shows file type. The next nine show read, write and execute rights for owner, group and everyone else. Read counts as 4, write as 2 and execute as 1. Mode 640 gives the owner read/write and the group read access. Changing the owner generally requires administrator privileges, simulated here.",[
["ls -l timing.rpt","Inspect the owner, group and mode.","Inspect timing.rpt.","-rw-r--r-- 1 learner design 24 Nov 30 09:00 timing.rpt"],
["chmod 640 timing.rpt","Set owner, group and other permissions.","Give the owner read/write and the group read-only access.",""],
["sudo chown maya timing.rpt","Transfer ownership to the example account maya.","Transfer the report to maya.",""],
["ls -l timing.rpt","Verify the changed file details.","Verify the owner and permissions.","-rw-r----- 1 maya design 24 Nov 30 09:00 timing.rpt"]]],
["Search file contents","Search inside reports","Find a timing result buried in lines of tool output.","grep prints lines containing a search pattern. Add -n for line numbers and -i to ignore capitalization. This helps you jump directly to a timing result or an error in a long run log.",[
["cat timing.rpt","Inspect the sample data.","Read the sample timing report.","Path group: core\nSlack (MET) 0.05 ns\nslack (VIOLATED) -0.12 ns"],
["grep -in slack timing.rpt","Ignore case and include line numbers.","Find both slack lines with their line numbers.","2:Slack (MET) 0.05 ns\n3:slack (VIOLATED) -0.12 ns"]]],
["Read large logs","Inspect a run log","Check the beginning and end of a long tool run.","head and tail show a limited number of lines. Use -n to set the count. On a workstation, less lets you page through a file and search with /, while tail -f follows new lines until you press Ctrl+C.",[
["head -n 2 route.log","Read the first two lines.","Check how the route run began.","Starting route\nLoading design: core"],
["tail -n 2 route.log","Read the final two lines.","Check how the route run ended.","DRC violations: 0\nRouting complete"]]],
["Copy and move","Organize run outputs","Keep a snapshot before renaming a working report.","cp makes a second file. mv gives a file a new name or moves it into another directory. Both take the source first and the destination second. Choose a fresh destination name when you want to preserve existing results.",[
["cp timing.rpt timing.bak","Save a backup copy.","Back up timing.rpt as timing.bak.",""],
["mv timing.rpt postroute.rpt","Rename the working report.","Rename timing.rpt to postroute.rpt.",""],
["ls","Check both names.","Verify the renamed report and its backup.","postroute.rpt  timing.bak"]]],
["Pipes & redirection","Build a report pipeline","Filter a report, count violations and save a summary.","A pipe sends the printed output of one command to the input of another. grep selects matching lines, and wc -l counts lines. The result counts matching lines, so it represents a path count only when each path has exactly one matching line.",[
["grep VIOLATED timing.rpt","Print lines containing VIOLATED.","Inspect the violated slack lines.","slack (VIOLATED) -0.12\nslack (VIOLATED) -0.04"],
["grep VIOLATED timing.rpt | wc -l","Count the matching lines.","Pipe the matches into a line count.","2"],
["grep VIOLATED timing.rpt > failures.txt","Write the filtered lines to a file.","Save the matching lines in failures.txt.",""],
["cat failures.txt","Inspect the saved output.","Read the summary file.","slack (VIOLATED) -0.12\nslack (VIOLATED) -0.04"]]],
["Shell automation","Repeat a check across runs","Use one Bash loop to review several timing reports.","A for loop repeats commands for each matching file. The pattern *.rpt selects report names. Each pass stores one name in f. Quoting \"$f\" keeps that name together even when it contains spaces. In a one-line loop, semicolons separate the parts.",[
["ls","See which reports will match.","List the reports in this lab.","hold.rpt  setup.rpt"],
['for f in *.rpt; do echo "$f"; done',"Print each matching file name.","Loop over the reports and print each name.","hold.rpt\nsetup.rpt"],
['for f in *.rpt; do echo "$f"; grep slack "$f"; done',"Print each name followed by its slack line.","Extend the loop to print each report’s slack.","hold.rpt\nslack (MET) 0.08\nsetup.rpt\nslack (VIOLATED) -0.12"]]]
];
lessons.push(...advancedLessons);
const $ = id => document.getElementById(id);
let saved = {};
try { saved = JSON.parse(localStorage.getItem("unix-lab-v1")) || {}; } catch {}
let current = Number.isInteger(saved.current) && lessons[saved.current] ? saved.current : 0;
const completed = new Set(Array.isArray(saved.completed) ? saved.completed : []);
let step, hinted;
function save(){try{localStorage.setItem("unix-lab-v1",JSON.stringify({current,completed:[...completed]}))}catch{}}
function rows(steps){const box=document.createElement("div");for(const [cmd,desc] of steps){const row=document.createElement("div");row.className="row";const code=document.createElement("code");code.textContent=cmd;const copy=document.createElement("span");copy.textContent=desc;row.append(code,copy);box.append(row)}return box}
function navigation(){const nav=$("nav");nav.replaceChildren();lessons.forEach(([name],index)=>{const b=document.createElement("button");const n=document.createElement("span");n.textContent=completed.has(index)?"✓":String(index+1).padStart(2,"0");b.append(n,name);if(index===current){b.className="active";b.setAttribute("aria-current","step")}b.onclick=()=>openLesson(index);nav.append(b)});$("count").textContent=completed.size+"/"+lessons.length;$("bar").style.width=(completed.size/lessons.length*100)+"%"}
function openLesson(index){current=index;step=0;hinted=false;const [label,title,intro,concept,steps]=lessons[index];$("crumb").textContent=label;$("title").textContent=title;$("intro").textContent=intro;$("concept").textContent=concept;$("kicker").textContent="LESSON "+String(index+1).padStart(2,"0")+" / "+lessons.length;$("commands").replaceChildren(rows(steps));renderStudy(index);$("output").textContent="Guided shell · "+label;$("feedback").textContent="";$("entry").value="";$("entry").disabled=false;$("form").hidden=false;$("hint").hidden=false;$("next").hidden=true;updateTask();navigation();save()}
function updateTask(){const steps=lessons[current][4];$("task").textContent="Step "+(step+1)+" of "+steps.length+" · "+steps[step][2]}
$("hint").onclick=()=>{$("feedback").textContent="Try typing: "+lessons[current][4][step][0];$("entry").focus()};
$("form").onsubmit=e=>{e.preventDefault();const steps=lessons[current][4];if(step>=steps.length)return;const [expected,,,result]=steps[step];const input=$("entry").value.trim();$("output").textContent+="\n$ "+input;$("entry").value="";if(input!==expected){$("feedback").textContent="This guided lab checks the command shown for this step. Use Show hint to see its spelling."; }else{if(result)$("output").textContent+="\n"+result;step++;if(step===steps.length){completed.add(current);save();navigation();$("task").textContent="Lesson complete";$("feedback").textContent=completed.size===lessons.length?"You’ve completed all the labs. Select any lesson to practice again.":"Your progress is saved in this browser.";$("form").hidden=true;$("hint").hidden=true;$("next").hidden=current===lessons.length-1}else{updateTask();$("feedback").textContent="Correct. Continue with the next step."}}$("output").scrollTop=$("output").scrollHeight};
$("next").onclick=()=>{openLesson(current+1);window.scrollTo(0,0)};
function renderStudy(index){const box=$("terms");box.replaceChildren();for(const [term,meaning] of study[index].terms){const row=document.createElement("div");row.className="term";const key=document.createElement("code");key.textContent=term;const value=document.createElement("span");value.textContent=meaning;row.append(key,value);box.append(row)}$("study-note").textContent=study[index].note}
function renderReferences(){const q=$("ref-search").value.trim().toLowerCase();const box=$("refs");box.replaceChildren();let count=0;lessons.forEach(([name,,,,steps],index)=>{const matches=steps.filter(([cmd,description])=>(name+" "+cmd+" "+description).toLowerCase().includes(q));if(!matches.length)return;count++;const section=document.createElement("section");const h=document.createElement("h3");h.textContent=name;const button=document.createElement("button");button.type="button";button.className="open-ref";button.textContent="Open lesson";button.onclick=()=>{$("dialog").close();openLesson(index);window.scrollTo(0,0)};section.append(h,button,rows(matches));box.append(section)});$("ref-empty").hidden=count!==0}
$("ref-search").addEventListener("input",renderReferences);renderReferences();
$("reference").onclick=()=>$("dialog").showModal();$("close").onclick=()=>$("dialog").close();
function drawChip(){const c=$("chip").getContext("2d");const p=(x,y,z)=>[160+(x-y)*.92,117+(x+y)*.44-z];function line(points,color,w=1){c.beginPath();points.forEach(([x,y,z],i)=>c[i?"lineTo":"moveTo"](...p(x,y,z)));c.strokeStyle=color;c.lineWidth=w;c.stroke()}function face(points,color){c.beginPath();points.forEach(([x,y,z],i)=>c[i?"lineTo":"moveTo"](...p(x,y,z)));c.closePath();c.fillStyle=color;c.fill();c.strokeStyle="#86b590";c.stroke()}for(let i=-150;i<=150;i+=14){line([[i,-145,0],[i,145,0]],"#28503d");line([[-145,i,0],[145,i,0]],"#28503d")}for(let i=-40;i<=40;i+=8){for(const sign of [-1,1]){const a=sign*49,b=sign*(67+Math.abs(i)%19),d=i+sign*10;line([[a,i,0],[b,i,0],[b+sign*9,d,0],[sign*105,d,0]],"#6fa477");line([[i,a,0],[i,b,0],[d,b+sign*9,0],[d,sign*105,0]],"#6fa477")}}for(const [r,z] of [[53,6],[46,13],[39,22]]){face([[-r,r,z],[r,r,z],[r,r,z-6],[-r,r,z-6]],"#446a4b");face([[r,r,z],[r,-r,z],[r,-r,z-6],[r,r,z-6]],"#365841");face([[-r,-r,z],[r,-r,z],[r,r,z],[-r,r,z]],"#507a55")}for(let i=-27;i<30;i+=9){line([[i,-27,23],[i,27,23]],"#8db18a");line([[-27,i,23],[27,i,23]],"#8db18a")}}
drawChip();openLesson(current);
