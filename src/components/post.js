import './post.css';
import like from '../assets/like.svg'

function post({textContent, dislikes, likes}) { 

    return (
        <div className="textbox">

            <div className='content'> 
                
            </div>

            <div className="textbox-footer">

                <button className='like-button'>
                    <img src={like} className='like-icon' alt='like'></img>
                </button>
                <span>{dislikes}</span>
                
                <button className='dislike-button'>
                    <img src={like} className='dislike-icon' alt='like'></img>
                </button>
                <span>{likes}</span>

            </div>

        </div>
    );
};

export default post;