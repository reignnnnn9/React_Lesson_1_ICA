
const Card = ({name, title, bio, skills, image, email}) => {

    return(
        <div className="cardCss">
            <h1>{name}'s Portfolio</h1>
            <img src={image} alt={title} />
            <div>
                <p>Name: {name}</p>
                <p>Email: {email}</p>
                <p>Bio: {bio}</p>
            </div>
            <h2>Skills</h2>
            <ul>
                {skills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                ))}
            </ul>
        </div>
    )
}

export default Card;