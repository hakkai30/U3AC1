function renderApp() {
    const app = document.getElementById('app');

    function Header({ title, user }) {
        return (
            <h1>
                {title} {user ? user : 'usuario random'}
            </h1>
        );
    }

    function LikeButton() {
        const [likes, setLikes] = React.useState(0);

        function handleClick() {
            setLikes(likes + 1);
        }

        return (
            <button onClick={handleClick}>
                Like ({likes})
            </button>
        );
    }

    function HomePage() {
        const names = ['Ada Lovelace', 'Grace Hopper', 'Margaret Hamilton'];

        return (
            <div>
                {names.map((name) => (
                    <Header 
                        key={name} 
                        title="Bienvenido" 
                        user={name} 
                    />
                ))}
                <div style={{ marginTop: '20px' }}>
                    <LikeButton />
                </div>
            </div>
        );
    }

    const root = ReactDOM.createRoot(app);
    root.render(<HomePage />);
}

window.onload = () => {
    renderApp();
};