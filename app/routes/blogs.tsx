import React, { useEffect, useState } from "react"
import "./styles/Blogs.scss"
import { useSearchParams } from "@remix-run/react";


export default function Blogs() {
    const [searchParams] = useSearchParams();
    const blogid = searchParams.get("blogid");
    const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);
    const BlogContent = [

        {
            id: 1, title: "JavaScript Lexical Scope, Lexical Environment, Scope Chain & Closure — Explained Like the JS Engine",
            content: "In this article, we'll build these concepts step by step and understand them from the engine's perspective.",
            content1: "",
            img: `${import.meta.env.BASE_URL}blog-1.png`
        },
    ]

    useEffect(() => {
        if (blogid) {
            const parsedBlogId = Number(blogid);
            if (!isNaN(parsedBlogId)) {
                setSelectedBlogId(parsedBlogId);
            } else {
                setSelectedBlogId(null);
            }
        }
    }, [blogid]);

    return (
        <div className="blogs">
            {BlogContent.map((blog) => (
                <div className="blogs-container">
                    <div className="blogs-image-container">
                        <img src={blog.img} className="blogs-image" alt="blog image" />
                    </div>
                    <h1 className="title">{blog.title}</h1>
                    <div className="blogs-content-container">
                        <h2 className="heading">Introduction</h2>
                        <span className="content">{blog.content}</span>
                        <h2 className="heading">Lexical Scope, Lexical Environment, Scope Chain & Closure</h2>
                        <span className="content">{blog.content1}</span>
                        <pre>
                            <code>
                                {`
let dynamicVar = "I'm Global";
function checkScope() {
    console.log(dynamicVar);
}
function anotherFunction() {
    let dynamicVar = "I'm local";
    checkScope(); // <-- call is being executed from here
}
anotherFunction();
                        `}
                                <p>Output : </p>{`I'm Global`}
                            </code>
                        </pre>
                        <span className="content">
                            <pre>
                                A function can access its own variables as well as variables from its outer scope.
                                The scope is determined by where a function is defined, not where it is executed.
                                Note: Before execution, JavaScript looks at the code structure and decides which variables a function can access. This is known as Lexical (Static) Scoping.
                            </pre>
                        </span>
                        <h2 className="heading">Solution</h2>
                        <span className="content">
                            <pre>
                                A Lexical Environment is an internal object created during execution that stores variables/functions and a reference to its parent scope.
                                Combination of:
                                Local Memory (Variables/Functions)
                                Reference to its Parent Lexical Environment
                                Together, they enable Scope Chaining.
                            </pre>

                        </span>
                        <pre>
                            <code>
                                {`
const globalVar = "I am g
function outerFunction() {
  const outerVar = "I am 
  function innerFunction() {
    const innerVar = "I am local";
    console.log(innerVar);
    console.log(outerVar);
    console.log(globalVar);
  }
  return innerFunction;

outerFunction();
}`
                                }
                                <p>Output : </p> {` I am local
                    I am outer
                    I am global
`}
                            </code>
                        </pre>
                        <span className="content">
                            <pre>
                                When someone asks, “Where is the closure?”
                                Open DevTools → console.dir(fn) → Expand [[Scopes]].
                                There it is:
                                Closure — the lexical environment that keeps your variables alive even after the outer function has returned.
                            </pre>
                        </span>
                        <pre>
                            <code>
                                {`
function outerFunction() {
    let a = 10;
function innerFunction() {
        a++;
        console.log(a);
        return a;
    }
    return inner;

let fn = outer();
fn();
fn();
fn();1`
                                }

                                <p>Output : </p> {`
11
12
13
`}
                            </code>
                        </pre>
                        <span className="content">
                            <pre>
                                Final One-Line Difference
                                Lexical Scope → Defines what a function can access.
                                Lexical Environment → Stores variables and references to parent scopes.
                                Scope Chain → The path JavaScript follows to find variables.
                                Closure → A function plus the preserved Lexical Environment it remembers even after the outer function has finished execution.
                            </pre>
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );


};