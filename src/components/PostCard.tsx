import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Avatar } from './Avatar';
import { fetchUser } from '../api';
import { Post, User } from '../types';

// Module-level cache: shared across all PostCard instances for the whole session.
// This means if two posts have the same user_id, only ONE API call is made.
const userCache = new Map<number, User>();

interface PostCardProps {
  post: Post;
  onPress: () => void;
}

export function PostCard({ post, onPress }: PostCardProps) {
  // Pre-populate from cache immediately (no loading flash if already fetched)
  const [user, setUser] = useState<User | null>(
    userCache.get(post.user_id) ?? null
  );
  const [loadingUser, setLoadingUser] = useState(!userCache.has(post.user_id));

  useEffect(() => {
    // Already cached — nothing to do
    if (userCache.has(post.user_id)) return;

    fetchUser(post.user_id)
      .then((data) => {
        userCache.set(post.user_id, data);
        setUser(data);
      })
      .catch(() => {
        // Silently fall back to "User #id" display
      })
      .finally(() => setLoadingUser(false));
  }, [post.user_id]);

  const displayName = user?.name ?? `User #${post.user_id}`;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.72}
    >
      {/* Top row: avatar + name + chevron */}
      <View style={styles.headerRow}>
        <Avatar name={displayName} size={44} />

        <View style={styles.userInfo}>
          {loadingUser ? (
            <View style={styles.nameSkeleton} />
          ) : (
            <Text style={styles.userName} numberOfLines={1}>
              {displayName}
            </Text>
          )}
          <Text style={styles.postId}>Post #{post.id}</Text>
        </View>

        <Text style={styles.chevron}>›</Text>
      </View>

      {/* Post content */}
      <Text style={styles.title} numberOfLines={2}>
        {post.title}
      </Text>
      <Text style={styles.body} numberOfLines={3}>
        {post.body}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    // iOS shadow
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    // Android shadow
    elevation: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E1B4B',
    marginBottom: 2,
  },
  postId: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  nameSkeleton: {
    height: 14,
    width: 110,
    borderRadius: 7,
    backgroundColor: '#EAECF4',
    marginBottom: 4,
  },
  chevron: {
    fontSize: 24,
    color: '#C4C6D4',
    marginLeft: 8,
    lineHeight: 28,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E1B4B',
    lineHeight: 22,
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  body: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 21,
  },
});
