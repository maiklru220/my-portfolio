import React, { ElementRef, useRef } from 'react';
import { Button } from '../../../components/Button';
import { Container } from '../../../components/Container';
import { SectionTitle } from '../../../components/SectionTitle';
import { S } from './Contact_Styles';
import emailjs from '@emailjs/browser';

export const Contact: React.FC = () => {
	const form = useRef<ElementRef<'form'>>(null);

	const sendEmail = (e: any) => {
		e.preventDefault();

		if (!form.current) return;

		emailjs
			.sendForm('service_e8uil2e', 'template_sbwn3go', form.current, {
				publicKey: 'MxAfQD6Ecb1gFlFCu',
			})
			.then(
				() => {
					console.log('SUCCESS!');
				},
				(error) => {
					console.log('FAILED...', error.text);
				}
			);
		e.target.reset();
	};
	return (
		<S.Contact id={'contact'}>
			<Container>
				<SectionTitle>Contact</SectionTitle>
				<S.Form ref={form} onSubmit={sendEmail}>
					<S.Field required placeholder={'name'} name={'user name'} />
					<S.Field required placeholder={'email'} name={'email'} />
					<S.Field required placeholder={'subject'} name={'subject'} />
					<S.Field
						required
						placeholder={'message'}
						as={'textarea'}
						name={'message'}
					/>
					<Button type={'submit'}>Send message</Button>
				</S.Form>
			</Container>
		</S.Contact>
	);
};
