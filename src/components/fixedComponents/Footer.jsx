const Footer = () => {
    return (
        <footer className='d-flex bg-dark py-3 mt-4'>
            <span className='text-white m-auto'>
                <strong>EPICODE</strong> - Copyright {new Date().getFullYear()}
            </span>
        </footer>
    );
}

export default Footer;