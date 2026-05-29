import Link from 'next/link'
import { BeakerIcon, BoxesIcon, LayoutDashboardIcon } from 'lucide-react'

export const Header = () => {
	return (
		<header className='w-full border-b border-slate-200 bg-white px-8 py-4 shadow-sm'>
			<nav>
				<ul className='flex items-center gap-6 text-lg'>
					<li>
						<Link
							href='/'
							className='inline-flex items-center gap-2 text-slate-700 transition-colors hover:text-blue-600'
						>
							<LayoutDashboardIcon size={18} />
							Главная
						</Link>
					</li>
					<li>
						<Link
							href='/tests'
							className='inline-flex items-center gap-2 text-slate-700 transition-colors hover:text-blue-600'
						>
							<BeakerIcon size={18} />
							Испытания
						</Link>
					</li>
					<li>
						<Link
							href='/batches'
							className='inline-flex items-center gap-2 text-slate-700 transition-colors hover:text-blue-600'
						>
							<BoxesIcon size={18} />
							Партии
						</Link>
					</li>
				</ul>
			</nav>
		</header>
	)
}
