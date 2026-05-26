import React from 'react';
import UndrawBooks from '../assets/assets-library react/Undraw_Books.svg';

const Landing = () => {
    return (
        <section className="landing">
            <header>
                <div className="header__container">
                    <div className="header__description">
                        <h1>Florida's most awarded online Library platform</h1> 
                        <h2> Find your dream book with <span className="purple">Library</span></h2>
                        <a href="features">
                            <button className="btn">Browse books</button>
                        </a>
                    </div>
                    <figure className="header__img--wrapper">
                        <img src={UndrawBooks} alt="Books" className="header__img" />
                    </figure>
                </div>
            </header>
        </section>
    );
}

export default Landing;