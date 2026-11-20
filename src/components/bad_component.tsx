// eslintチェック確認用

import { Link } from "react-router"

import { useEffect, useState, ReactNode } from 'react'

import { Foo } from './'
import path from 'node:path';

import type { FC } from 'react'

// @ts-ignore
type bad_type = { a: string, b: number, node?: ReactNode }
interface bad_iface { value: Array<string> }

const snake_case_value = 1
const unusedValue = 'unused';
let anyValue: any = JSON.parse('{}')

enum bad_enum { A, B }

function plainFunction(arg) {
  debugger;
  if (arg) return arg
  if (arg == null) { return null }
  if (true) { console.log('always') }
  if (arg.length) { return 1 }
  1 + 1;
  return anyValue.foo.bar(arg)
}

const arrowWithoutType = x => x * 2

const emptyBlock = () : void => {
}

const tryEmpty = (): void => {
  try {
    JSON.parse('{')
  } catch (e) {}
}

const floating = (): void => {
  fetch('/test.json');
  Promise.resolve(1);
  Promise.reject(new Error('x'));
}

const nonNull = document.getElementById('root')!;

const longObject = {
  a: 1,
  b: 2
}

const longArray = [
  1,
  2
]

const statements = (): void => { const a = 1; const b = 2; const c = 3; void a; void b; void c; }

const spaced = (a: number,  b: number): number => a +  b;

const mixed = (a: number, b: number, c: number): number => a + b * c - a % b

const template = (value: object): string => `${value}`

const throwString = (): void => {
  throw 'error'
}

const asyncNoAwait = async (): Promise<number> => {
  return 1
}

if (anyValue)
{
  anyValue = 1
}
else
{
  anyValue = 2
}

switch (anyValue) {
  case 1:
    const caseDecl = 1
    void caseDecl
  case 2:
    break
}

export function BadComponent(props: { items: string[], count: number, title: string, onSelect: (v: string) => void, doIt: () => void }) {
  const [state, setState] = useState(0)
  const [text, setText] = useState('')

  if (props.count > 0) {
    useEffect(() => {
      console.log(state)
    }, [])
  }

  useEffect(() => {
    setState(props.count)
  }, [])

  useEffect(() => {
    setText(props.title + state)
  }, [props.title])

  const random = Math.random()
  const handleClick = async () => {
    await fetch('/api')
  }

  function doThing() {
    props.onSelect(text)
  }

  return (
    <>
      <div class="wrapper" id='main' className="a" onClick={() => doThing()} style={{color: 'red'}} href="x">
        {props.count && <span>{props.count}</span>}
        {props.items.map((item, index) => <li key={index}>{item}</li>)}
        {props.items.map((item) => <li>{item}</li>)}
        <button onClick={doThing}>save</button>
        <button type="button" onClick={props.doIt}>x</button>
        <button type="button" onClick={props.onSelect}>y</button>
        <button type="button" onClick={handleClick}>async</button>
        <a href="https://example.com" target="_blank">external</a>
        <p>Don't use ' or "quotes" // not a comment</p>
        <img src="a.png" />
        <input value={text} />
        <Link to="/" key="x" id="y" ref={null} data-x="1" aria-label="l" onClick={doThing} className="c">link</Link>
        <div id="a" id="b" />
        <>
          <div />
        </>
        {random}
      </div>
    </>
  )
}

export default function DefaultComponent() {
  return <div>{ path.sep }</div>
}

export const Unused = ({ a, b }: { a: string, b: string }): React.JSX.Element => <div>{a}</div>
   
   


const trailingSpaces = 1;   
