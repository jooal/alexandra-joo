import { useState, useEffect, useCallback } from 'react';
import { Book, Wrench, Users, Lightbulb, ChevronLeft, ChevronRight } from 'lucide-react';

function ThoughtsSection() {
  const [currentPodcastIndex, setCurrentPodcastIndex] = useState(0);
  const [currentToolIndex, setCurrentToolIndex] = useState(0);

  const podcasts = [
    {
      title: 'Today Explained',
      url: 'https://www.vox.com/today-explained-podcast',
      thumbnail: 'https://i.scdn.co/image/ab6765630000ba8a09566ab5ce34d2e0916c6383',
    },
    {
      title: 'The Knowledge Project',
      url: 'https://www.samharris.org/podcast',
      thumbnail: 'https://fs.blog/wp-content/uploads/2018/05/KP-logo-red-1400px.png',
    },
    {
      title: 'How I Built This',
      url: 'https://podcasts.apple.com/us/podcast/how-i-built-this-with-guy-raz/id1150510297',
      thumbnail:
        'https://media.npr.org/assets/img/2018/08/03/npr_hibt_podcasttile_sq-98320b282169a8cea04a406530e6e7b957665b3f.jpg?s=1400&c=66&f=jpg',
    },
    {
      title: 'The Indicator',
      url: 'https://www.npr.org/podcasts/510325/the-indicator-from-planet-money',
      thumbnail:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS76tBfGZrEOcwa4rMJsC4NCM5ie0LuM6TiMg&s',
    },
    {
      title: 'The Daily',
      url: 'https://podcasts.apple.com/us/podcast/the-daily/id1200361736',
      thumbnail:
        'https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/ab/64/66/ab6466a9-9a7d-e20e-7a3d-bc5be37d29ce/mza_15084852813176276273.jpg/600x600bb.webp',
    },
  ];

  const tools = [
    {
      title: 'Cursor',
      url: 'https://cursor.com',
      thumbnail:
        'https://cursor.com/marketing-static/_next/image?url=%2Fmarketing-static%2Fdownload%2Fapp-icon-3d-light.png&w=3840&q=70',
    },
    {
      title: 'Framer',
      url: 'https://www.framer.com/',
      thumbnail:
        'https://y4pdgnepgswqffpt.public.blob.vercel-storage.com/creators/107446/xpZr8yYS_400x400-2-MqZMjb2zlessnXickTqkyAzkfqz6le.jpg',
    },
    {
      title: 'Notion',
      url: 'https://www.notion.so/',
      thumbnail: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
    },
    {
      title: 'Canva',
      url: 'https://www.canva.com/',
      thumbnail:
        'https://replacehumans.ai/wp-content/uploads/2025/01/Untitled-design-2025-01-28T101702.381.png',
    },
    {
      title: 'Claude',
      url: 'https://claude.ai/',
      thumbnail:
        'https://mintlify.s3.us-west-1.amazonaws.com/anthropic/_generated/favicon/apple-touch-icon.png?v=3',
    },
  ];

  const nextPodcast = useCallback(() => {
    setCurrentPodcastIndex((prev) => (prev + 1) % podcasts.length);
  }, [podcasts.length]);

  const prevPodcast = () => {
    setCurrentPodcastIndex((prev) => (prev - 1 + podcasts.length) % podcasts.length);
  };

  const nextTool = useCallback(() => {
    setCurrentToolIndex((prev) => (prev + 1) % tools.length);
  }, [tools.length]);

  const prevTool = () => {
    setCurrentToolIndex((prev) => (prev - 1 + tools.length) % tools.length);
  };

  useEffect(() => {
    const podcastInterval = setInterval(nextPodcast, 5000);
    const toolInterval = setInterval(nextTool, 5000);
    return () => {
      clearInterval(podcastInterval);
      clearInterval(toolInterval);
    };
  }, [nextPodcast, nextTool]);

  const currentPodcast = podcasts[currentPodcastIndex];
  const currentTool = tools[currentToolIndex];

  return (
    <div className="thoughts-section">
      <div className="thoughts-container-bento">
        {/* Header */}
        <div className="thoughts-header">
          <h2>Recently</h2>
          <p className="update-date">Updated November 2025</p>
        </div>

        <div className="bento-grid">
          <div className="bento-card bento-card-large">
            <div className="bento-card-header">
              <div className="icon-wrapper icon-wrapper-blue">
                <Book className="icon" />
              </div>
              <h2>Reading</h2>
            </div>
            <div className="bento-card-content">
              <div className="bento-item">
                <h3>The Experience Economy by Pine and Gilmore </h3>
                <p>
                  The most successful businesses are those that can create compelling, memorable
                  experiences for customers.
                </p>
              </div>
              <div className="bento-item">
                <h3>The Midnight Library by Matt Haig</h3>
                <p>
                  The struggle of living with regret and remorse and the reminder to remain
                  intentional about the life you're living.
                </p>
              </div>
            </div>
          </div>

          <div className="bento-card bento-card-tall bento-card-gradient">
            <div className="bento-card-header">
              <div className="icon-wrapper icon-wrapper-purple">
                <Lightbulb className="icon" />
              </div>
              <h2 className="purple-text">Thinking About</h2>
            </div>
            <div className="bento-card-content">
              <div className="bento-item">
                <p className="bento-item-description">
                  The more experience I gain, the more I realize how much culture and environment
                  shape everything. The same person can thrive or completely stall depending on
                  where they're planted. Great work doesn't just come from talented people, it comes
                  from teams that feel psychologically safe, leadership that actually listens, and
                  an environment where people are set up to do their best work. The company culture
                  isn't a perk. It's the foundation.
                </p>
              </div>
              <div className="bento-item">
                <p className="bento-item-description">
                  As companies rush to implement AI, the instinct is to bolt it onto existing
                  workflows. The real unlock isn't using AI to speed up human processes, it's
                  rethinking the process entirely around AI with a human in the loop. The teams
                  getting it right aren't asking "how do we add AI here?" they're asking "how do
                  we rebuild this process with AI at the center?"
                </p>
              </div>
            </div>
          </div>

          <div className="bento-card tool-carousel-card">
            <div className="bento-card-header">
              <div className="icon-wrapper icon-wrapper-green">
                <Wrench className="icon" />
              </div>
              <h2>Using & Loving</h2>
            </div>
            <div className="tool-carousel">
              <div className="tool-carousel-content">
                <a
                  href={currentTool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tool-link-with-thumbnail"
                >
                  <img
                    src={currentTool.thumbnail}
                    alt={`${currentTool.title} logo`}
                    className="tool-thumbnail"
                  />
                  <h3>{currentTool.title}</h3>
                </a>
              </div>
              <div className="carousel-controls">
                <button onClick={prevTool} className="carousel-button" aria-label="Previous tool">
                  <ChevronLeft className="carousel-icon" />
                </button>
                <div className="carousel-indicators">
                  {tools.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentToolIndex(index)}
                      className={`carousel-indicator ${index === currentToolIndex ? 'active' : ''}`}
                      aria-label={`Go to tool ${index + 1}`}
                    />
                  ))}
                </div>
                <button onClick={nextTool} className="carousel-button" aria-label="Next tool">
                  <ChevronRight className="carousel-icon" />
                </button>
              </div>
            </div>
          </div>

          <div className="bento-card podcast-carousel-card">
            <div className="bento-card-header">
              <div className="icon-wrapper icon-wrapper-orange">
                <Users className="icon" />
              </div>
              <h2>Listening to</h2>
            </div>
            <div className="podcast-carousel">
              <div className="podcast-carousel-content">
                <a
                  href={currentPodcast.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="podcast-link-with-thumbnail"
                >
                  <img
                    src={currentPodcast.thumbnail}
                    alt={`${currentPodcast.title} podcast artwork`}
                    className="podcast-thumbnail"
                  />
                  <h3>{currentPodcast.title}</h3>
                </a>
              </div>
              <div className="carousel-controls">
                <button
                  onClick={prevPodcast}
                  className="carousel-button"
                  aria-label="Previous podcast"
                >
                  <ChevronLeft className="carousel-icon" />
                </button>
                <div className="carousel-indicators">
                  {podcasts.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentPodcastIndex(index)}
                      className={`carousel-indicator ${index === currentPodcastIndex ? 'active' : ''}`}
                      aria-label={`Go to podcast ${index + 1}`}
                    />
                  ))}
                </div>
                <button onClick={nextPodcast} className="carousel-button" aria-label="Next podcast">
                  <ChevronRight className="carousel-icon" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ThoughtsSection;
