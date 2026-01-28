import React from 'react';
import styled from 'styled-components';
import { Container } from '../../../components/Container';
import { FlexWrapper } from '../../../components/FlexWrapper';
import { Icon } from '../../../components/icon/Icon';
import { SectionTitle } from '../../../components/SectionTitle';
import { Slider } from '../../../components/slider/Slider';
import { theme } from '../../../styles/Theme';
import { S } from './../skills/Skills_Styles';

export const Testimony: React.FC = () => {
	return (
		<StyledTestimony id={'testimony'}>
			<Container>
				<FlexWrapper direction={'column'} align={'center'} justify={'center'}>
					<SectionTitle>Testimony</SectionTitle>
					<S.IconWrapper>
						<Icon iconId={'quote'} />
					</S.IconWrapper>
					<Slider />
				</FlexWrapper>
			</Container>
		</StyledTestimony>
	);
};

const StyledTestimony = styled.section`
	position: relative;
	min-height: 50vh;
	background-color: #a1a0aa;
	padding: 100px 0;

	@media ${theme.media.mobile} {
		min-width: 360px;
		justify-content: center;
		align-items: center;
	}

	${S.IconWrapper} {
		margin: 40px 0 85px;
	}
`;
