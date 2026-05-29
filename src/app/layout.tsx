import { ReactQueryProvider } from '@/shared/providers/react-query-provider'
import { Header } from '@/widgets/header'
import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
	variable: '--font-montserrat',
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
	title: 'ЛИС строительных материалов',
	description: 'Контроль качества асфальтобетона и железобетона',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='ru'>
			<body
				className={`${montserrat.variable} ${montserrat.className} min-h-screen bg-background text-foreground antialiased`}
			>
				<ReactQueryProvider>
					<Header />
					{children}
				</ReactQueryProvider>
			</body>
		</html>
	)
}
