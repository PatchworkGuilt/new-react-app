import express from 'express';
import path from "path";
import fs from 'fs';
import type {Request, Response} from 'express';
import cors from "cors";

const app = express();
const port = 3000;
app.use(cors());


class Node {
    leafWord: string | undefined;
    children: Record<string, Node>;

    constructor(){
        this.leafWord = undefined;
        this.children = {};
    }

    getChild(letter: string){
        return this.children[letter] || undefined;
    }

    setChild(letter: string, node: Node){
        this.children[letter] = node;
    }
}

class WordTree {
    root: Node;

    constructor(){
        this.root = new Node();
    }

    addWord(word: string){
        let currentNode = this.root;
        word.split('').forEach(letter => {
            const child = currentNode.getChild(letter);
            if(child){
                currentNode = child;
            } else {
                const newNode = new Node();
                currentNode.setChild(letter, newNode);
                currentNode = newNode;
            }
        })
        currentNode.leafWord = word;
    }

    search(query: string){
        let currentNode = this.root;
        for (let char of query.split('')){
            currentNode = currentNode.getChild(char);
            if(!currentNode){
                return [];
            }
        }

        const results: string[] = [];
        const nodesToSearch = [currentNode];
        while(nodesToSearch.length > 0){
            let node = nodesToSearch.shift();
            if(!node){
                continue;
            }
            if(node.leafWord){
                results.push(node.leafWord)
            }
            Object.values(node?.children).forEach(child=>nodesToSearch.push(child))
        }

        return results;
    }
}

const wordTree = new WordTree();
const wordList = fs.readFileSync(path.join(process.cwd(), "/server/wordlist.txt"), { encoding: 'utf8' }).split('\n');
wordList.forEach(word=>wordTree.addWord(word));

const MAX_RESULTS_LENGTH = 20;
app.get('/search', (req: Request, res: Response) => {
    const query = req.query.query as string | undefined;
    if(query){
        const results = wordTree.search(query);
        res.send(results.splice(0, MAX_RESULTS_LENGTH));
    } else {
        res.send([])
    }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});