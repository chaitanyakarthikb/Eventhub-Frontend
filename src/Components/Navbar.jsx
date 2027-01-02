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

    const val = getVal(5);
    return(
        <>
        Hey this is my Navbar, and the value that needs to be printed is : {val}
        </>
    )
}

export default Navbar;