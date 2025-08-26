import Item from "./Item"

function Lista(){
    return(
        <>
            <h2>celulares</h2>
    <ul>
               
  <Item
    nome = "Samsung Galaxy S24"
    processador = "Snapdragon 8 Gen 3"
    armazenamento ="256 GB"
    anoLancamento = "2024"
        />
   </ul>
   
   <ul>
  <Item
    nome= "iPhone 15"
    processador= "A16 Bionic"
    armazenamento= "128 GB"
    anoLancamento= "2023"
  />
 </ul>

  <ul>
  <Item
    nome= "Xiaomi 14"
    processador= "Snapdragon 8 Gen 3"
    armazenamento= "256 GB"
    anoLancamento = "2023"
  />
   </ul>
  
  <ul>
  <Item
    nome= "Motorola Edge 50 Pro"
    processador= "Snapdragon 7 Gen 3"
    armazenamento= "256 GB"
    anoLancamento= "2024"
  />
</ul>

<ul>
  <Item
    nome= "ASUS ROG Phone 8 Pro"
    processador= "Snapdragon 8 Gen 3"
    armazenamento= "512 GB"
    anoLancamento= "2024"
/>
  </ul>

  <ul>
  <Item
    nome= "Realme GT 6"
    processador= "Snapdragon 8s Gen 3"
    armazenamento= "256 GB"
    anoLancamento= "2024"
  />
 </ul>

 <ul>
  <Item
    nome="Samsung Galaxy A55"
    processador= "Exynos 1480"
    armazenamento= "128 GB"
    anoLancamento= "2024"
  />
  </ul>

<ul>
  <Item
    nome= "iPhone SE (2022)"
    processador= "A15 Bionic"
    armazenamento= "64 GB"
    anoLancamento="2022"
  />
  </ul>

<ul>
    <Item
    nome = "Redmi Note 13 Pro+ 5G"
    processador = "MediaTek Dimensity 7200"
    armazenamento = "256 GB"
    anoLancamento = "2024"
/>
  </ul>
  
<ul>
    <Item
    nome = "Motorola Moto G84"
    processador = "Snapdragon 695"
    armazenamento = "256 GB"
    anoLancamento = "2023"
/>
    </ul>
        </>
    )
}

export default Lista