import BlogCard from '../components/BlogCard'

const blogs = [
  { id: 1, title: 'CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund', excerpt: 'We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further Increase the duration of the Gilt funds we hold. Read more...', date: 'Apr 18, 2024' },
  { id: 2, title: 'Craftsman Automation: Poised for Growth Amid Temporary Headwinds', excerpt: 'Unlock this post by trail Craftsmen Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resillent with a focus on growth and innovation', date: 'Apr 05, 2024' },
  { id: 3, title: 'The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review', excerpt: 'FY24 brought us a 42% gain in our Capitalmind Focused portfolio, gently outperforming the Nifty 29%. Its been a bit of a rollercoster, especially these last few months, but thats part of the equity investing, Its like having a compass', date: 'Apr 03, 2024' },
  { id: 4, title: 'A Small CAD for India, Yet Again', excerpt: 'Yet again, Indias Current Account Deficit is a mere 10 bn in the quarter (Dec 2023) less than levels more than a decade back, and less than 2017-18 too. Why net of gold? Its not really a current account impart....', date: 'Mar 27, 2024' },
]

const Cards = [
  {title: "Get Started", description: "Read our getting started guide to get the most out of your Capitalmind Subscription"},
  {title: "Community", description: "Join the conversion on our exclusive community on Slack for Capitalmind Premium subscribers"},
  {title: "Visit Website", description: "Keep up with our latest content on our website"}
]

export default function Home() {
  return (
    <div className="container" style={{ width: "calc(100% - 256px)", marginLeft: "auto" }}>
      <h2 className="text-2xl font-semibold mb-4">Home</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        {Cards.map((cardData, index) => (
          <div
            key={index}
            className="p-6 border rounded-lg shadow hover:shadow-md transition cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <h6>{cardData.title}</h6>
              <img
                src="/redirect.png"
                alt="redirect icon"
                className="w-4 h-4"
              />
            </div>
            <p className="text-gray-500 text-sm">{cardData.description}</p>
          </div>
        ))}
      </div>
      <h2 className='text-xl font-semibold mb-2'>Latest Posts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
        {blogs.map(b => <BlogCard key={b.id} blog={b} />)}
      </div>
    </div>
  )
}