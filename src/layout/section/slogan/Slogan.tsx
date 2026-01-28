import React from 'react';
import styled from 'styled-components';
import { Button } from '../../../components/Button';
import { Container } from '../../../components/Container';
import { FlexWrapper } from '../../../components/FlexWrapper';
import { SectionTitle } from '../../../components/SectionTitle';

export const Slogan: React.FC = () => {
	return (
		<StyledSlogan>
			<Container>
				<FlexWrapper direction={'column'} align={'center'}>
					<SectionTitle>I Am Available For Freelance</SectionTitle>
					<Button
						onClick={() => {
							document
								.getElementById('contact')
								?.scrollIntoView({ behavior: 'smooth' });
						}}
					>
						Hire me
					</Button>
				</FlexWrapper>
			</Container>
		</StyledSlogan>
	);
};

const StyledSlogan = styled.section`
	min-height: 30vh;
	background-color: #b58d52;
`;
