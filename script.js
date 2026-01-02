document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("main_grid");
    const wrapper = document.getElementById("grid_wrapper");
    const rows = 5;
    const cols = 5;
    const cellSize = 60; // same as CSS width/height
    const gap = 5;

    const graph = {
        1:{left:15,up:21},2:{up:6},4:{left:1, right:5},5:{down:12, right:6},
        6:{left:17,up:20,down:24},7:{up:5, down:15},9:{right:2,down:10},
        10:{right:11,left:4},11:{down:9,up:1},12:{left:7, up:18, down:24,right:22},
        13:{left:7, right:1},14:{up:6,left:16},15:{down:17,right:2, left:10},
        16:{down:"mjolnr_12", left:17,up:24},17:{up:2,down:19,left:7},
        18:{left:13,right:25},19:{up:15, down:22},20:{up:0,right:23},
        21:{up:4,down:25},22:{left:14,down:4, right:17},23:{ left:11,right:20,up:9 },
        24:{right:19},25:{left:7, right:17, down:9,up:1}
    };

    let startNode = 23;
    let endNode = 20;

    // Generate grid
    for (let i = 1; i <= rows * cols; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.id = `cell-${i}`;
        cell.textContent = i;
let selectingEnd = false; // toggle between start/end selection

cell.addEventListener("click", () => {
    if (!selectingEnd) {
        // set start
        document.querySelectorAll(".cell.start").forEach(c => c.classList.remove("start"));
        startNode = i;
        cell.classList.add("start");
        selectingEnd = true; // next click sets end
    } else {
        // set end
        document.querySelectorAll(".cell.end").forEach(c => c.classList.remove("end"));
        endNode = i;
        cell.classList.add("end");
        selectingEnd = false; // next click sets start
    }
    // drawEdges();
    showDirections();
});

        if (i === startNode) cell.classList.add("start");
        if (i === endNode) cell.classList.add("end");

        grid.appendChild(cell);
    }

    function bfs(start, end) {
        const queue = [[start]];
        const visited = new Set();
        while(queue.length > 0) {
            const path = queue.shift();
            const node = path[path.length-1];
            if (node === end) return path;
            visited.add(node);
            const neighbors = graph[node];
            for (let dir in neighbors) {
                const target = neighbors[dir];
                if (typeof target !== "number") continue;
                if (!visited.has(target)) queue.push([...path, target]);
            }
        }
        return null;
    }

    function drawEdges() {
        // Remove existing lines
        wrapper.querySelectorAll(".line").forEach(l => l.remove());

        const path = bfs(startNode, endNode) || [];

        for (let node in graph) {
            const neighbors = graph[node];
            const nodeNum = parseInt(node);
            const nodeRow = Math.floor((nodeNum-1)/cols);
            const nodeCol = (nodeNum-1) % cols;
            const x1 = nodeCol * (cellSize+gap) + cellSize/2;
            const y1 = nodeRow * (cellSize+gap) + cellSize/2;

            for (let dir in neighbors) {
                const target = neighbors[dir];
                if (typeof target !== "number") continue;
                const targetRow = Math.floor((target-1)/cols);
                const targetCol = (target-1)%cols;
                const x2 = targetCol*(cellSize+gap) + cellSize/2;
                const y2 = targetRow*(cellSize+gap) + cellSize/2;

                const line = document.createElement("div");
                line.classList.add("line");

                const length = Math.hypot(x2-x1, y2-y1);
                const angle = Math.atan2(y2-y1, x2-x1) * 180/Math.PI;

                line.style.width = length+"px";
                line.style.transform = `translate(${x1}px,${y1}px) rotate(${angle}deg)`;
                line.style.height = "3px";

                // Highlight path edges
                for (let i=0; i<path.length-1; i++) {
                    if ((parseInt(node) === path[i] && target === path[i+1]) || 
                        (parseInt(node) === path[i+1] && target === path[i])) {
                        line.classList.add("path");
                    }
                }

                wrapper.appendChild(line);
            }
        }
    }

    function showDirections() {
        const path = bfs(startNode,endNode);
        if (!path) {
            console.log("No path found!");
            return;
        }

        const directions = [];
        for(let i=0;i<path.length-1;i++){
            const cur = path[i];
            const next = path[i+1];
            const moves = graph[cur];
            for (let dir in moves){
                if(moves[dir]===next){
                    directions.push(dir);
                    break;
                }
            }
        }
        console.log("Direction sequence:", directions.join(" → "));
       document.getElementById("directions").textContent = directions.join(" → ");

    }

    // drawEdges();
    showDirections();
});



// const graph = {
//     1:{left:15,up:21},
//     2:{up:6},
//     4:{left:1, right:5},
//     5:{down:12, right:6},
//     6:{left:17,up:20,down:24},
//     7:{up:5, down:15},
//     9:{right:2,down:10},
//     10:{right:11,left:4},
//     11:{down:9,up:1},//this starts from mjolnr_12
//     12:{left:7, up:18, down:24,right:22},
//     13:{left:7, right:1, up:null},
//     14:{up:6,left:16},
//     15:{down:17,right:2, left:10},
//     16:{down:"mjolnr_12", left:17,up:24},//outside maze
//     17:{up:2,down:19,left:7, right:null},
//     18:{left:13,right:25, up:null, down:null,},
//     19:{up:15, down:22},
//     20:{up:0,right:23},//0=dungeon entrance
//     21:{up:4,down:25},
//     22:{left:14,down:4, right:17},
//     23: { left: 11,right:20,up:9 },//23 is starting cell
//     24:{right:19},
//     25:{left:7, right:17, down:9,up:1}
// };