const Navbar = ()=>{
    const getVal =(price)=>{
        if(price<0){
            return 0;
        }else if(price >0 && price < 5){
            return price*8;
        }else{
            return 10;
        }
    }

    const calculateTax = (amount) => {
    if (amount > 1000) {
        return amount * 0.18;
    } else if (amount > 500) {
        return amount * 0.10;
    } else {
        return amount * 0.05;
    }
};

    const val = getVal(5) + calculateTax(1250);
    return(
        <>
        Hey this is my Navbar, and the value that needs to be printed is : {val}
        </>
    )
}

export default Navbar;