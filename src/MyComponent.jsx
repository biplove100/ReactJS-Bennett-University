import './MyComponent.css';

function MyComponent({ phone }) {
    return (
        <div>
            <h1>{phone.name}</h1>

            <p>{phone.description}</p>
            <p>Available Phones : {phone.allPhones.map(phone => <span key={phone}>{phone}, </span>)}</p>
            <p>{phone.Price}</p>
        </div>
    );
}

export default MyComponent;