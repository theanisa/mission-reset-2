import './App.css'
//not prefferd to write function like this but we can do it
function App() {
  function handleClick(){
    alert('I am CLicked.')
  }
  //arrow function er moto koreo likhte pari and eta beshi prefferd
 const handleCLick2 = () => {
  alert('I am CLicked2')
 }
 //arekta way jeta beshi prefferd and beshi use kora hoy seta hocche arrow function er moto kore likha but function keyword er maddhome declare kora
 const handleClick3 = function(num){
  alert(num + 10)
 }

  return ( 
<>
<h3>Hello React</h3>
{/* ekhane amra onclick event handler er moto kore e likhbo but ektu different .. onClick call kore shei function jeta declare korsi shetar nam paranthesis e boshiye dibo*/}
{/* eventhandler example: <button onclick="handleClick()">Click Me</button> */}
<button onClick={handleClick}>CLick Me</button>
<button onClick={handleCLick2}>CLick Me 2 </button>
{/* ekhane age () deyar karon age function take wrap kore ana pore bola je ei function ke call koro .. ar na hole jdi handleClick(5) ditam tahole page load er shmy e automatic call hoye jaito. but amra to chacchi button e click hole show koruk */}
<button onClick={() => handleClick3(5)}>CLick Me 3</button>

</>
  )
}

export default App
