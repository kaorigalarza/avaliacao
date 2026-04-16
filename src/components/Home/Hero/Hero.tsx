import Image from 'next/image';
import hero from '@../../public/Hero.png';

export default function Hero() {
  return (
    <section className='bg-[var(--prim-light)] px-[8%] py-12 lg:px-[10%]'>
      <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 lg:flex-row'>
        <div className='w-full lg:w-1/2'>
          <div className='hero-content'>
            <h1 className='GolosText text-5xl font-semibold leading-[1.05] text-[var(--white)] md:text-6xl lg:text-[5rem]'>
              No Pain
              <span className='mt-2 flex items-center gap-3'>
              </span>
              <span className='block'>No Gain</span>
            </h1>

            <p className='GolosText mt-5 text-lg text-[var(--grey)] md:text-xl'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.{' '}
            </p>

            <div className='mt-8 flex flex-wrap items-center gap-4'>
              <button className='GolosText rounded-md bg-[var(--second)] px-6 py-3 text-lg text-[var(--white)] transition-all duration-300 hover:opacity-90'>
                Saiba mais
              </button>

              <button className='GolosText rounded-md bg-[var(--almostblack)] px-6 py-3 text-lg text-[var(--white)] transition-all duration-300 hover:opacity-90'>
                Planos
              </button>
            </div>
          </div>
        </div>

        <div className='w-full lg:w-1/2'>
          <div className='hero-image'>
            <Image
              src={hero}
              alt='Imagem Banner'
              className='relative z-10 w-full md:w-[80%] lg:w-[80%]'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
