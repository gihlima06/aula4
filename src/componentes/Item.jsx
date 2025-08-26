import PropType from "prop-types"

function Item({nome, anoLancamento, processador, armazenamento}){
    return(
        <>
            <li>{nome} - {anoLancamento} - {processador} -{armazenamento}</li>
        </>
    )
}

Item.propTypes = {
    marca: PropType.string,
    lançamento: PropType.number,
}

export default Item