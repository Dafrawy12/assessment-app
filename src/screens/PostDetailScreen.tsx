import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar } from '../components/Avatar';
import { CommentCard } from '../components/CommentCard';
import { fetchUser, fetchComments } from '../api';
import { Comment, User, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'PostDetail'>;

export function PostDetailScreen({ route }: Props) {
  const { post } = route.params;

  const [user, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const [comments, setComments] = useState<Comment[]>([]);
  const [loadingComments, setLoadingComments] = useState(true);
  const [commentsError, setCommentsError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch user name & email for this post
    fetchUser(post.user_id)
      .then(setUser)
      .catch(() => {}) // falls back to "User #id"
      .finally(() => setLoadingUser(false));

    // Fetch comments for this post
    fetchComments(post.id)
      .then(setComments)
      .catch(() => setCommentsError('Could not load comments.'))
      .finally(() => setLoadingComments(false));
  }, [post.id, post.user_id]);

  const displayName = user?.name ?? `User #${post.user_id}`;

  // This renders at the TOP of the FlatList — the full post card + section header.
  // Using ListHeaderComponent keeps the entire screen (post + comments) scrolling together.
  const ListHeader = (
    <View>
      {/* ── Full Post Card ───────────────────────────────────────────────── */}
      <View style={styles.postCard}>
        <View style={styles.userRow}>
          <Avatar name={displayName} size={50} />
          <View style={styles.userInfo}>
            {loadingUser ? (
              <View style={styles.skeleton} />
            ) : (
              <Text style={styles.userName}>{displayName}</Text>
            )}
            {user?.email ? (
              <Text style={styles.userEmail} numberOfLines={1}>
                {user.email}
              </Text>
            ) : null}
          </View>
        </View>

        <Text style={styles.postTitle}>{post.title}</Text>
        <Text style={styles.postBody}>{post.body}</Text>
      </View>

      {/* ── Comments Section Header ──────────────────────────────────────── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Comments</Text>
        {!loadingComments && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{comments.length}</Text>
          </View>
        )}
      </View>
    </View>
  );

  // Shown inside the FlatList when comments are loading / empty / error
  const ListEmpty = loadingComments ? (
    <View style={styles.centered}>
      <ActivityIndicator color="#4F46E5" />
      <Text style={styles.loadingText}>Loading comments…</Text>
    </View>
  ) : commentsError ? (
    <Text style={styles.errorText}>{commentsError}</Text>
  ) : (
    <Text style={styles.emptyText}>No comments on this post yet.</Text>
  );

  return (
    <FlatList
      data={comments}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <CommentCard comment={item} />}
      ListHeaderComponent={ListHeader}
      ListEmptyComponent={ListEmpty}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },

  // ── Post Card ─────────────────────────────────────────────────────────────
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  userInfo: {
    flex: 1,
    marginLeft: 14,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E1B4B',
    marginBottom: 3,
  },
  userEmail: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  skeleton: {
    height: 16,
    width: 130,
    borderRadius: 8,
    backgroundColor: '#EAECF4',
  },
  postTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E1B4B',
    lineHeight: 26,
    marginBottom: 14,
    textTransform: 'capitalize',
  },
  postBody: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 25,
  },

  // ── Comments Section ──────────────────────────────────────────────────────
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E1B4B',
  },
  badge: {
    marginLeft: 10,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4F46E5',
  },

  // ── States ────────────────────────────────────────────────────────────────
  centered: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#6B7280',
  },
  errorText: {
    textAlign: 'center',
    color: '#EF4444',
    fontSize: 14,
    paddingVertical: 24,
  },
  emptyText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 14,
    paddingVertical: 24,
  },
});
