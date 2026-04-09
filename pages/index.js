import Head from 'next/head'
import InteractiveCalendar from '../components/InteractiveCalendar'

export default function Home() {
  return (
    <>
      <Head>
        <title>Wall Calendar</title>
        <meta name="description" content="Interactive wall calendar with date range selection and notes" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap"
          rel="stylesheet"
        />
      </Head>
      <InteractiveCalendar />
    </>
  )
}
