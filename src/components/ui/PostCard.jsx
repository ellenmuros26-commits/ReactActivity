import React from 'react';
import './style/post-card.css';

export default function PostCard({ post }) {
    const username = post.user?.name || 'Guest User';

    const formattedDate = post.created_at
        ? new Date(post.created_at).toLocaleString()
        : 'Just now';

    return (
        <div className="post-item">
            <div className="post-content">
                <div className="post-header">
                    <span className="post-username">
                        {username}
                    </span>

                    <small className="post-timestamp">
                        {formattedDate}
                    </small>
                </div>

                <p className="post-message">
                    {post.message || 'No message available'}
                </p>
            </div>
        </div>
    );
}