import { theme } from '../../../styles/Theme';
import styled from 'styled-components';




const Skills = styled.section`
  position: relative;
`;


const Skill = styled.div`
	width: 330px;
	flex-grow: 1;
	padding: 57px 17px 62px;
	display: flex;
	flex-direction: column;
	align-items: center; /* центр по горизонтали */
	text-align: center;

	@media ${theme.media.mobile} {
		padding: 62px 0 40px;
		align-items: center;
		text-align: center;
	}
`;

export const IconWrapper = styled.div`
	position: relative;

	&::before {
		content: '';
		display: inline-block;
		width: 80px;
		height: 80px;
		background: rgba(255, 255, 255, 0.1);
		transform: rotate(-45deg) translate(-50%, -50%);

		position: absolute;
		top: 50%;
		left: 50%;
		transform-origin: top left;
		margin: 0 auto;

		&::before {
			position: absolute;
			content: '';
			top: -20px;
			left: 30px;
			width: 360px;
			height: 470px;
			border: 5px solid ${theme.colors.accent};
		}

		&::before {
			position: absolute;
			content: '';
			top: -20px;
			left: 30px;
			width: 360px;
			height: 470px;
			border: 5px solid ${theme.colors.accent};
		}
	}
`;

const SkillTitle = styled.h3`
	margin: 50px 0 15px;
	text-transform: uppercase;
	max-width: 330px;
	width: 100%;
`;

const SkillText = styled.p`
	max-width: 330px;
	width: 100%;
`;

export const S = {
    Skills,
    Skill,
    IconWrapper,
    SkillTitle,
    SkillText
}


