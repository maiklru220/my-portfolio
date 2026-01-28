import { Font } from './../../../styles/Common';
import  styled from 'styled-components';
import { theme } from './../../../styles/Theme';



const Main = styled.section`
display: flex;
min-height: 100vh;
background-color: #b6c0bf;

@media ${theme.media.mobile} {
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 0 10px; /* 🔹 небольшие отступы, чтобы не прилипало к краю */
}
`;

const TextBlock = styled.div`
display: flex;
flex-direction: column;
align-items: flex-start;
text-align: left;
width: 640px;
margin-left: -40px;

@media ${theme.media.mobile} {
    align-items: flex-start; /* 🔹 чтобы текст центрировался */
    text-align: left;
    margin: 0 auto;
    width: 100%;
    max-width: 360px;
    padding: 0 15px;
}
`;

const PhotoWrapper = styled.div`
position: relative;
z-index: 0;
flex-shrink: 0; /* 🔥 не даёт фото и рамке сжиматься */

&::before {
    content: '';
    width: 370px;
    height: 470px;
    border: 5px solid ${theme.colors.accent};
    position: absolute;
    top: -24px;
    left: 24px;
    z-index: -1;

    @media ${theme.media.mobile} {
        width: 314px;
        height: 414px;
        top: -20px;
        left: 17px;
    }
}

@media ${theme.media.mobile} {
    margin-top: 65px;
    margin-inline: auto; /* 🔹 вместо margin-left/right — центрирует */
    display: flex;
    justify-content: center;
    align-items: center;
}
`;

const Photo = styled.img`
flex-shrink: 0; /* 🔥 предотвращает сжатие фото */
width: 350px;
top: -40px;
height: 430px;
object-fit: cover;
margin-top: -5px;

@media ${theme.media.mobile} {
    width: 310px;
    height: 380px;
    margin: 0 auto;
}
`;

const MainTitle = styled.h1`
${Font({
    family: "'Poppins', sans-serif",
    weight: 400,
    Fmax: 27,
    Fmin: 20,
})};

p {
    display: none;
}
`;

const Name = styled.h2`
${Font({
    family: "'Poppins', 'Josefin Sans', sans-serif",
    weight: 700,
    Fmax: 50,
    Fmin: 36,
})}
letter-spacing: 0.09em;
margin: 15px 0;
font-size: 45px;

span {
    position: relative;
    z-index: 0;
    white-space: nowrap;

    &::before {
        content: '';
        display: inline-block;
        width: 100%;
        height: 20px;
        background: ${theme.colors.accent};
        position: absolute;
        bottom: 0;
        z-index: -1;
    }
}

@media ${theme.media.mobile} {
    margin: 8px 0;
    letter-spacing: 0.05em;
    font-size: 31px;
}
`;

const SmallText = styled.h2`
font-weight: 400;
font-size: 14px;
margin: 0;

@media ${theme.media.mobile} {
    font-size: 12px;
    margin: 8px 0 12px;
}
`;

export const S = {
    Main,
    TextBlock,
    PhotoWrapper,
    Photo,
    MainTitle,
    Name,
    SmallText
}