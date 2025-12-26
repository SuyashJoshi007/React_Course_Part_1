function customRender(reactElement, container){
    // const domElement = document.createElement(reactElement.type)
    // domElement.innerHTML = reactElement.children

    // domElement.setAttribute('href', reactElement.props.href)
    // domElement.setAttribute('target', reactElement.props.target)

    // container.appendChild(domElement)

    // The new version using the loops ->

    const domElement = document.createElement(reactElement.type)

    domElement.innerHTML = reactElement.children

    for(const prop in reactElement.props)
    {
        // This is for the saftety and id no longer needed ->
        if(prop === 'children') continue;

        domElement.setAttribute(prop, reactElement.props[prop])
    }

    container.appendChild(domElement)

}
const reactElement = {
    type : 'a',
    props :{
        href : 'https://www.google.com',
        target : '_blank',
    },
    children : 'Go to Google'
}
const mainContainer = document.getElementById('root') 

customRender(reactElement, mainContainer)