# Respostes Activitat AC1 - ReactJS

2

* **Per què ocorre l'error de sintaxi inicial?**
  L'error ocurre perquè el navegador intenta llegir JSX (`<h1>...</h1>`) com si fos JavaScript estàndard. El navegador no entén el caràcter `<` en aquest context sense un compilador.
* **A quines línies de vanilla JS substitueix el JSX?**
  Substitueix a `document.createElement('h1')`, `document.createTextNode(...)` i `appendChild()`

3

* **Observació del desplegament:** Un cop afegit el CDN de Babel i canviat el tipus d'script a `text/babel`, el navegador ja no llança l'error `SyntaxError`. El text "Develop. Preview. Ship." es mostra correctament a la pantalla.
* **Observació de la consola:** Si obrim la consola del navegador, podem veure un avís (warning) que informa que Babel està transformant el codi JSX en temps real per convertir-lo en JS vàlid per al motor del navegador.

4

* **Diferència entre Vanilla JS i JSX:**
    - **Vanilla JS (Imperatiu):** Ens obliga a definir el procediment detallat de manipulació del DOM (el "com" es fa). Cal especificar cada pas de creació i inserció d'elements.
    - **JSX/React (Declaratiu):** Ens permet definir directament l'estat final de la interfície que desitgem (el "què" volem). React s'encarrega de sincronitzar el DOM automàticament.

* **Exemples de llenguatges:**
    - **Llenguatge Imperatiu:** C, Java (estil tradicional), Assembly o un bucle `for` clàssic on controles cada iteració manualment.
    - **Llenguatge Declaratiu:** SQL (demanes dades sense dir com buscar-les al disc), HTML (defines l'estructura sense dir com dibuixar els píxels), CSS o Prolog.

5

* **Què és un component de React?**
    És una funció que defineix una part de la interfície.
* **En quin llenguatge està escrit el fragment que retorna un component?**
    El fragment que retorna està escrit en **JSX**.
* **Quines són les dues regles obligatòries per als components?** 
    1. El nom de la funció ha de començar sempre amb **majúscula inicial** (ex: `Header`).
    2. S'han de renderitzar fent servir la **notació d'etiqueta HTML** (ex: `<Header />`).
* **Observació sobre l'avís (Warning):** Si intentem passar la funció directament (`root.render(header)`), React ens avisa que les funcions no són vàlides com a "fills" i que hem de fer servir la sintaxi d'etiqueta.

6

* **Quants components pot carregar el `root.render`?**
  Només pot carregar **un únic component**. Per mostrar més components, aquests han d'estar aniuats dins del component principal (el component "root").

7 

D'acord amb la jerarquia proposada a la imatge, l'aplicació es carregaria aniuant els components de la següent manera:

* **Nivell 1 (Arrel):** El component principal seria `HomePage`. 
* **Nivell 2 (Fills directes de HomePage):** Dins del retorn JSX de `HomePage`, carregaríem els components `<Header />`, `<Article />` i `<Footer />`. 
* **Nivell 3 (Fills de Header):** Dins del component `Header`, aniuaríem `<Logo />`, `<Title />` i `<Nav />`. 
* **Nivell 4 (Fills de Nav):** Finalment, el component `Nav` contindria tres instàncies del component `<Link />`. 

Aquesta organització permet que, tot i la limitació de renderitzar un sol component al DOM real, puguem construir interfícies extremadament complexes i modulars.

8

* **De quina paraula és abreviatura "prop"?**
  És l'abreviatura de la paraula anglesa **property** (propietat).

* **Pot un component fill canviar el valor de les propietats que li passa el pare?**
  No. Les props són **immutables**. Això significa que el component fill només les pot llegir; si cal modificar una dada, s'ha de fer a través de l'estat del pare.

* **Sintaxi per definir valors per defecte:**
  La manera més moderna i neta de fer-ho a React és mitjançant la desestructuració d'objectes de JavaScript directament en els paràmetres de la funció:
  `function NomComponent({ propietat = "valor per defecte" }) { ... }`.

10 

* **Quina és la notació per incloure JS a dins de fragments JSX?**
  La notació consisteix a envoltar el codi JavaScript amb **claus** o "brackets" `{ }`. Qualsevol expressió que retorni un valor (com una variable, una operació matemàtica o un operador ternari) es pot posar dins d'aquestes claus per ser renderitzada.

11

* **Què retorna el mètode `map`?**
  El mètode `map` retorna un **nou array** amb els resultats de la funció aplicada a cada element de l'array original[cite: 236, 239]. En React, això és fonamental perquè JSX pot renderitzar arrays d'elements directament dins de les claus `{ }`.

12

* **Diferència entre l'atribut d'event en JSX i en HTML:**
  - En **HTML** l'atribut s'escriu tot en minúscules (`onclick`) i el valor és un string que crida la funció (`"handleClick()"`).
  - En **JSX** s'utilitza **camelCase** (`onClick`) i el valor es passa com una referència a la funció entre claus `{handleClick}`, sense parèntesis.

* **Avantatges de declarar el handler dins del component:**
  L'avantatge principal és l'**encapsulament**. En estar dins, el handler té accés directe a les variables, props i (més endavant) a l'estat d'aquest component específic, sense dependre de funcions globals.

* **Com passar un handler declarat fora del component?**
  Es faria mitjançant les **props**. El component pare passaria la funció com si fos qualsevol altra propietat:
  - Pare: `<LikeButton onClickExtern={miFuncionExterna} />`
  - Fill: `function LikeButton({ onClickExtern }) { ... }`

* **Si afegim una altra instància del component `LikeButton`, el seu estat serà independent?**
  Sí. Cada vegada que utilitzem un component, React crea una instància separada amb el seu propi estat. Si fas clic en un botó, el comptador de l'altre no es veurà afectat.

* **Per què el handler es declara dins del component ara que hi ha estat?**
  Perquè la funció `setLikes` (el modificador) es crea dins de l'àmbit del component. Si el handler estigués fora, no tindria accés a la funció específica per modificar els likes d'aquella instància.

* **Pot el pare modificar directament l'estat d'un fill?**
  No directament. L'estat és privat del component que el declara. El pare no pot entrar a la funció del fill i cridar al seu `setLikes`.

* **Alguna manera de modificar des del pare l'estat del fill?**
  L'única manera seria que el pare passés una nova "prop" al fill i que el fill fes servir un `useEffect` (un altre hook) per actualitzar el seu estat intern quan la prop canviï, o millor encara, fent el que s'anomena "elevar l'estat" (posar l'estat al pare i passar la funció de modificació al fill com una prop).

* **Si el pare tingués un estat, com el passaria als seus fills?**
  El passaria mitjançant les **props**, com si fos una variable normal. El fill rebria el valor de l'estat però no el podria modificar a menys que el pare també li passés la funció modificadora (`setAlgo`) com a prop.

