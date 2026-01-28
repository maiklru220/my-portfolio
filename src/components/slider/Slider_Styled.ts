import { theme } from './../../styles/Theme';
import styled from 'styled-components';



const Slider = styled.div`
display: flex;
flex-direction: column;
align-items: center;
width: 100%;
max-width: 500px;
`;


const Slide = styled.div`
text-align: center;
`;


const Text = styled.p`
`;


const Name = styled.span`
font-family: 'Josefin Sans', 'sans-serif';
font-weight: 600;
font-size: 16px;
letter-spacing: 0.06em;
text-transform: uppercase;
text-align: center;
color: ${theme.colors.font};
margin: 22px 0 42px;
display: inline-block;
`;

const Pagination = styled.div`
span {
    display: inline-block;
    border-radius: 20px;
    width: 7px;
    height: 7px;
    background-color: palegreen;
    background: rgba(255, 255, 255, 0.5);

    & + span {
        margin-left: 5px;
    }

    &.active {
        background-color: ${theme.colors.accent};
        width: 20px;
    }
}
`;

export const S = {
    Slider,
    Slide,
    Text,
    Name,
    Pagination
}