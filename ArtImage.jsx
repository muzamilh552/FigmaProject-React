import React from 'react';
import artImage from './assets/Art.png';
import './ArtImage.css'

function ArtImage() {
    return (
        <div className='Art'>
            <img src={artImage} alt="Art" />
        </div>
    );
}

export default ArtImage;
