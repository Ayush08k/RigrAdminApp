import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Modal, 
  Alert 
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppStore, showAppAlert } from '@/src/store';
import { CommunityPost } from '@/src/types';
import { containsPhoneNumber } from '@/src/services/moderation';
import { Ionicons } from '@expo/vector-icons';

export default function CommunityScreen() {
  const { t } = useTranslation();
  const { 
    posts, 
    comments, 
    createPost, 
    addComment, 
    togglePostLike, 
    user 
  } = useAppStore();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postCategory, setPostCategory] = useState<CommunityPost['category']>('troubleshooting');

  // Comment expand state
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  // Live Phone detection warning
  const isPhoneDetectedLive = containsPhoneNumber(postContent) || containsPhoneNumber(postTitle);

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(p => p.category === selectedCategory);

  const handleCreatePost = () => {
    if (!postTitle.trim() || !postContent.trim()) {
      showAppAlert('Required', 'Please enter both Title and Content for your post.', 'warning');
      return;
    }

    const newPost = createPost(postTitle, postContent, postCategory);
    setCreateModalVisible(false);
    setPostTitle('');
    setPostContent('');

    if (newPost.hasMaskedPhone) {
      showAppAlert(
        'Phone Number Masked', 
        'Your post was published anonymously! Contact numbers were safely masked to comply with platform rules.',
        'info'
      );
    } else {
      showAppAlert(t('common.success'), 'Post published anonymously to the Owner Community!', 'success');
    }
  };

  const handleSendComment = (postId: string) => {
    if (!commentText.trim()) return;
    const newCmt = addComment(postId, commentText);
    setCommentText('');
    if (newCmt.hasMaskedPhone) {
      showAppAlert('Notice', 'Phone numbers in replies are automatically masked for privacy.', 'info');
    }
  };

  const getCategoryBadge = (cat: CommunityPost['category']) => {
    switch (cat) {
      case 'troubleshooting':
        return { label: t('community.categoryTroubleshooting'), color: '#D97706' };
      case 'market_rates':
        return { label: t('community.categoryMarketRates'), color: '#EA580C' };
      case 'operators':
        return { label: t('community.categoryOperators'), color: '#059669' };
      default:
        return { label: 'General', color: '#64748B' };
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Community Anonymity & Safety Banner */}
      <View style={styles.aliasBanner}>
        <View style={styles.aliasBannerLeft}>
          <Ionicons name="shield-checkmark" size={18} color="#D97706" />
          <View>
            <Text style={styles.aliasBannerTitle}>
              {t('kyc.aliasTitle')}: <Text style={styles.aliasHighlight}>{user?.aliasName || 'IronCrane42'}</Text>
            </Text>
            <Text style={styles.aliasBannerDesc}>{t('community.phoneBlockedWarning')}</Text>
          </View>
        </View>
      </View>

      {/* Action Header */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>{t('community.title')}</Text>
        <TouchableOpacity 
          style={styles.newPostBtn}
          onPress={() => setCreateModalVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={18} color="#FFFFFF" />
          <Text style={styles.newPostText}>{t('community.newPost')}</Text>
        </TouchableOpacity>
      </View>

      {/* Category Filter Pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {[
          { id: 'all', label: t('community.categoryAll') },
          { id: 'troubleshooting', label: t('community.categoryTroubleshooting') },
          { id: 'market_rates', label: t('community.categoryMarketRates') },
          { id: 'operators', label: t('community.categoryOperators') }
        ].map(c => (
          <TouchableOpacity 
            key={c.id}
            style={[styles.catPill, selectedCategory === c.id && styles.catPillActive]}
            onPress={() => setSelectedCategory(c.id)}
          >
            <Text style={[styles.catPillText, selectedCategory === c.id && styles.catPillTextActive]}>
              {c.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Post List */}
      {filteredPosts.map(post => {
        const catBadge = getCategoryBadge(post.category);
        const postComments = comments[post.id] || [];
        const isExpanded = expandedPostId === post.id;

        return (
          <View key={post.id} style={styles.postCard}>
            {/* Post Meta */}
            <View style={styles.postMetaRow}>
              <View style={styles.authorBadge}>
                <Ionicons name="person-circle" size={16} color="#94A3B8" />
                <Text style={styles.authorAlias}>{post.authorAlias}</Text>
              </View>
              <View style={[styles.catBadge, { borderColor: catBadge.color }]}>
                <Text style={[styles.catBadgeText, { color: catBadge.color }]}>{catBadge.label}</Text>
              </View>
            </View>

            {/* Post Title & Content */}
            <Text style={styles.postTitle}>{post.title}</Text>
            <Text style={styles.postContent}>{post.contentSanitized}</Text>

            {/* Safety Indicator if masked */}
            {post.hasMaskedPhone && (
              <View style={styles.maskedAlertBox}>
                <Ionicons name="lock-closed" size={12} color="#F59E0B" />
                <Text style={styles.maskedAlertText}>Direct phone numbers masked by RIGR Content Engine</Text>
              </View>
            )}

            {/* Action Bar: Likes & Comments */}
            <View style={styles.postActionsRow}>
              <TouchableOpacity 
                style={styles.actionBtn}
                onPress={() => togglePostLike(post.id)}
              >
                <Ionicons 
                  name={post.isLiked ? "heart" : "heart-outline"} 
                  size={16} 
                  color={post.isLiked ? "#EF4444" : "#94A3B8"} 
                />
                <Text style={[styles.actionBtnText, post.isLiked && { color: '#EF4444' }]}>
                  {post.likesCount}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionBtn}
                onPress={() => setExpandedPostId(isExpanded ? null : post.id)}
              >
                <Ionicons name="chatbubble-outline" size={15} color="#94A3B8" />
                <Text style={styles.actionBtnText}>
                  {postComments.length} {t('community.comments')}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Expanded Comments Thread */}
            {isExpanded && (
              <View style={styles.commentsContainer}>
                <Text style={styles.commentsHeader}>{t('community.comments')}:</Text>
                {postComments.length === 0 ? (
                  <Text style={styles.noCommentsText}>No replies yet. Be the first to reply!</Text>
                ) : (
                  postComments.map(c => (
                    <View key={c.id} style={styles.commentItem}>
                      <View style={styles.commentHeader}>
                        <Text style={styles.commentAuthor}>{c.authorAlias}</Text>
                        <Text style={styles.commentTime}>Verified Owner</Text>
                      </View>
                      <Text style={styles.commentContent}>{c.contentSanitized}</Text>
                    </View>
                  ))
                )}

                {/* Add Comment Input */}
                <View style={styles.addCommentRow}>
                  <TextInput 
                    style={styles.commentInput}
                    placeholder={t('community.writeComment')}
                    placeholderTextColor="#64748B"
                    value={commentText}
                    onChangeText={setCommentText}
                  />
                  <TouchableOpacity 
                    style={styles.commentSendBtn}
                    onPress={() => handleSendComment(post.id)}
                  >
                    <Ionicons name="send" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        );
      })}

      {/* CREATE POST MODAL */}
      <Modal visible={createModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 6 }}>
              <Text style={styles.modalTitle}>{t('community.newPost')}</Text>
              <Text style={styles.modalSubtitle}>
                Posting anonymously as: <Text style={{ color: '#D97706', fontWeight: '700' }}>{user?.aliasName}</Text>
              </Text>

              {/* Live Warning if Phone Detected */}
              {isPhoneDetectedLive && (
                <View style={styles.liveWarningBox}>
                  <Ionicons name="warning" size={16} color="#D97706" />
                  <Text style={styles.liveWarningText}>
                    Phone pattern detected. It will be replaced with [Contact Number Removed] upon saving.
                  </Text>
                </View>
              )}

              {/* Category Selector */}
              <Text style={styles.fieldLabel}>Category</Text>
              <View style={styles.categoryPickerRow}>
                {[
                  { id: 'troubleshooting', label: 'Troubleshooting' },
                  { id: 'market_rates', label: 'Rates & Pricing' },
                  { id: 'operators', label: 'Operator Leads' }
                ].map(cat => (
                  <TouchableOpacity 
                    key={cat.id}
                    style={[styles.pickerBtn, postCategory === cat.id && styles.pickerBtnActive]}
                    onPress={() => setPostCategory(cat.id as any)}
                  >
                    <Text style={[styles.pickerBtnText, postCategory === cat.id && styles.pickerBtnTextActive]}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.fieldLabel}>{t('community.postTitle')}</Text>
              <TextInput 
                style={styles.textInput}
                placeholder={t('community.postTitlePlaceholder')}
                placeholderTextColor="#64748B"
                value={postTitle}
                onChangeText={setPostTitle}
              />

              <Text style={styles.fieldLabel}>{t('community.postContent')}</Text>
              <TextInput 
                style={[styles.textInput, styles.textArea]}
                placeholder={t('community.postContentPlaceholder')}
                placeholderTextColor="#64748B"
                multiline
                numberOfLines={4}
                value={postContent}
                onChangeText={setPostContent}
              />

              <View style={styles.modalBtnRow}>
                <TouchableOpacity 
                  style={styles.modalCancelBtn}
                  onPress={() => setCreateModalVisible(false)}
                >
                  <Text style={styles.modalCancelText}>{t('common.cancel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.modalSubmitBtn}
                  onPress={handleCreatePost}
                >
                  <Text style={styles.modalSubmitText}>{t('community.publishPost')}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 30,
  },
  aliasBanner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  aliasBannerLeft: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
  },
  aliasBannerTitle: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '700',
  },
  aliasHighlight: {
    color: '#D97706',
  },
  aliasBannerDesc: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 2,
    lineHeight: 14,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  newPostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#D97706',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  newPostText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11,
  },
  categoryScroll: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  catPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  catPillActive: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE68A',
  },
  catPillText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
  },
  catPillTextActive: {
    color: '#D97706',
    fontWeight: '700',
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  postMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  authorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  authorAlias: {
    color: '#1E293B',
    fontSize: 12,
    fontWeight: '700',
  },
  catBadge: {
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  catBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  postTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  postContent: {
    color: '#334155',
    fontSize: 13,
    lineHeight: 18,
  },
  maskedAlertBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 8,
  },
  maskedAlertText: {
    color: '#B45309',
    fontSize: 10,
    fontWeight: '600',
  },
  postActionsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionBtnText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
  },
  commentsContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  commentsHeader: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  noCommentsText: {
    color: '#94A3B8',
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 10,
  },
  commentItem: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  commentAuthor: {
    color: '#D97706',
    fontSize: 11,
    fontWeight: '700',
  },
  commentTime: {
    color: '#94A3B8',
    fontSize: 10,
  },
  commentContent: {
    color: '#334155',
    fontSize: 12,
  },
  addCommentRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 6,
  },
  commentInput: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    color: '#0F172A',
    paddingHorizontal: 12,
    paddingVertical: 7,
    fontSize: 12,
  },
  commentSendBtn: {
    backgroundColor: '#D97706',
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '86%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  modalTitle: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
  },
  modalSubtitle: {
    color: '#64748B',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 3,
    marginBottom: 12,
  },
  liveWarningBox: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  liveWarningText: {
    color: '#B45309',
    fontSize: 11,
    flex: 1,
    fontWeight: '600',
  },
  fieldLabel: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  categoryPickerRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  pickerBtn: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  pickerBtnActive: {
    borderColor: '#D97706',
    backgroundColor: '#FEF3C7',
  },
  pickerBtnText: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '600',
  },
  pickerBtnTextActive: {
    color: '#D97706',
    fontWeight: '700',
  },
  textInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    color: '#0F172A',
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
  },
  modalCancelText: {
    color: '#475569',
    fontWeight: '600',
    fontSize: 13,
  },
  modalSubmitBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#D97706',
  },
  modalSubmitText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  }
});
