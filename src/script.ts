console.log(document.constructor);

class Product {
  readonly type = "product";
  protected name: string;
  protected price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }

  public getPrice(): number {
    return this.price;
  }

  public static transformPrice(price: number): string {
    return `R$ ${price.toFixed(2)}`;
  }
}

class Book extends Product {}

const book = new Product("Book", 10);
console.log(book);
console.log(book.type);
//console.log(book.name);
console.log(Product.transformPrice(book.getPrice()));

if (book instanceof Product) {
  //
}

const product1 = ["notebook", 2500];
const product2: [string, number] = ["notebook", 2500];

if (typeof product1[1] === "number") {
  console.log("The price is a number");
}

const [name, price] = product2;

function getText(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);

  if (el) {
    return [el, el.innerText] as const;
  }

  return null;
}

const button = getText("button");

if (button) {
  let [el, text] = button;
  console.log(el, text);
}

const arr = [3, 5, 10, 20, 30];

const sum = arr.reduce((anterior, atual) => {
  return anterior + atual;
}, 0);

async function fetchVendas() {
  const response = await fetch("https://api.origamid.dev/json/vendas.js");
  const data = await response.json();
  console.log(data);
  somarVenda(data);
}

fetchVendas();

interface ProdutoDetalhes {
  marca: string;
  cor: string;
}

type Venda = [string, number, string, ProdutoDetalhes];

function somarVenda(data: Venda[]) {
  let result: number = data.reduce((anterior, venda) => {
    return anterior + venda[1];
  }, 0);

  document.body.innerHTML += `<p>Total: ${result}</p>`;
}

interface ProductInterface{
    nome: string;
    preco: number;
    novo:boolean;
}

let chave: keyof ProductInterface;

chave = "novo";

function coordenadas(x:number, y:number){
    return {x, y};
}

let coord:typeof coordenadas;
coord = (x:number, y:number)=>{
    return{
        x,
        y
    }
}

document.querySelector('a');

interface Elements{
    a: HTMLAnchorElement;
    vidio: HTMLVideoElement;
    div: HTMLElement;
    body: HTMLBodyElement;
    audio: HTMLAudioElement;
}

function selecionar<Chave extends keyof Elements>(seletor:Chave): Elements[Chave] | null{
    return document.querySelector(seletor)
}

selecionar('a')?.href;

interface Jogo{
    nome: string;
    ano: number;
    desenvolvedora: string;
    plataformas: string[];

}

interface Livro{
    nome: string;
    ano: number;
    autor: string;
    paginas: number;

}

async function fetchData<T>(url:string):Promise<T>{
    const base = "https://api.origamid.dev/json";
    const response = await fetch(base+url);
    return await response.json();
}

function checkInterface<Inteface>(obj: unknown, key:keyof Inteface):obj is Inteface{
    if(obj && typeof obj === "object" && key in obj){
        return true;
    }

    return false;
}

async function handleData(){
    const jogo = await fetchData("/jogo.json");
    
    if(checkInterface<Jogo>(jogo, 'desenvolvedora')){
        console.log(jogo.desenvolvedora.toLocaleLowerCase());
    }

    const livro = await fetchData("/livro.json")
    
    if(checkInterface<Livro>(livro, 'autor')){
        console.log(livro);
    }
}

handleData();

interface ProductOfTest{
    nome: string;
    quantidade: number;
}

const exemploProdTest = {
    nome: "Teste",
    quantidade: 10
}

function mostrarQuantidadePartial(produto: Partial<ProductOfTest>){
    console.log((produto?.quantidade ?? 0) + 40)
}

interface Post{
    titulo: string;
    visualizacoes: number;
    tags: string[];
    [key: string]: unknown;
}

const artigo:Post = {
    titulo: "Teste",
    visualizacoes: 2,
    tags:["HTML", "Front-end"],
    autor: "André"
}

interface ObjetoLiteral{
    [key:string]: unknown
}
function mostrarTitulo(obj:ObjetoLiteral2){
    if('titulo' in obj){
        console.log(obj.titulo)
    }
}

//mostrarTitulo(200)
type ObjetoLiteral2 = Record<string, unknown>;

mostrarTitulo({
    titulo: "HTML e CSS"
});

const newVariable:string = "Ok";

async function fetchVendasTest(){
    const response = await fetch("https://api.origamid.dev/json/vendas.json");
    const data = await response.json()
    console.log(data);
    somarVendasTeste(data);
}

interface ProdutoDetalhesTeste {
    marca: string;
    cor: string;
}

type VendaTeste = [
    string,
    number,
    string,
    ProdutoDetalhesTeste
];

function somarVendasTeste(data:VendaTeste[]){
    let total = 0;

    if(data.length == 0){
        return;
    }

    for (const venda of data) {
        total += venda[1];
    }

    let totalReducer = data.reduce((anterior, atual)=>{
        return anterior + atual[1];
    }, 0)

    document.body.innerHTML += `<p>Total:${total}<p>`
    document.body.innerHTML += `<p>Total2 :${totalReducer}<p>`
}
