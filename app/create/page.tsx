'use client';

import { useState, useRef, useEffect } from 'react';
import { Camera, Video, X, Check, MapPin, Tag, ChefHat, Navigation } from 'lucide-react';
import NavigationBar from '@/components/NavigationBar';
import { useStore } from '@/store/useStore';
import { Video as VideoType, Recipe } from '@/types';

export default function CreatePage() {
  const { addVideo, currentUser, setCurrentPosition, currentPosition } = useStore();
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVideo, setRecordedVideo] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [hasRecipe, setHasRecipe] = useState(false);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [recipeTitle, setRecipeTitle] = useState('');
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [ingredientInput, setIngredientInput] = useState('');
  const [instructions, setInstructions] = useState<string[]>([]);
  const [instructionInput, setInstructionInput] = useState('');
  const [servingSize, setServingSize] = useState(2);
  const [cookingTime, setCookingTime] = useState(30);
  const [gettingLocation, setGettingLocation] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    // GPS位置情報を取得
    if (navigator.geolocation && !currentPosition) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentPosition({ lat: latitude, lng: longitude });
          // 簡易的な位置情報（実際には逆ジオコーディングAPIを使用）
          setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        },
        (error) => {
          console.error('位置情報の取得に失敗しました:', error);
        }
      );
    }
  }, [currentPosition, setCurrentPosition]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedVideo(url);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('録画の開始に失敗しました:', error);
      alert('カメラへのアクセスが許可されていません');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleGetLocation = () => {
    setGettingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentPosition({ lat: latitude, lng: longitude });
          // 簡易的な位置情報（実際には逆ジオコーディングAPIを使用）
          setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
          setGettingLocation(false);
        },
        (error) => {
          console.error('位置情報の取得に失敗しました:', error);
          alert('位置情報の取得に失敗しました');
          setGettingLocation(false);
        }
      );
    } else {
      alert('位置情報サービスが利用できません');
      setGettingLocation(false);
    }
  };

  const handleAddIngredient = () => {
    if (ingredientInput.trim() && !ingredients.includes(ingredientInput.trim())) {
      setIngredients([...ingredients, ingredientInput.trim()]);
      setIngredientInput('');
    }
  };

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter((ing) => ing !== ingredientToRemove));
  };

  const handleAddInstruction = () => {
    if (instructionInput.trim()) {
      setInstructions([...instructions, instructionInput.trim()]);
      setInstructionInput('');
    }
  };

  const handleRemoveInstruction = (index: number) => {
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const handleToggleRecipe = () => {
    if (!hasRecipe) {
      setHasRecipe(true);
    } else {
      setHasRecipe(false);
      setRecipe(null);
    }
  };

  const handlePost = () => {
    if (!recordedVideo || !title || !description) {
      alert('タイトル、説明、動画を入力してください');
      return;
    }

    // レシピを作成
    let newRecipe: Recipe | undefined = undefined;
    if (hasRecipe && recipeTitle && ingredients.length > 0 && instructions.length > 0) {
      newRecipe = {
        id: Date.now().toString(),
        videoId: Date.now().toString(),
        title: recipeTitle,
        ingredients,
        instructions,
        servingSize,
        cookingTime,
      };
    }

    // 新しい動画を作成
    const newVideo: VideoType = {
      id: Date.now().toString(),
      videoUrl: recordedVideo,
      thumbnailUrl: recordedVideo, // 実際にはサムネイルを生成する必要があります
      title,
      description,
      author: currentUser || {
        id: '1',
        username: 'あなた',
        avatar: 'https://i.pravatar.cc/150?img=1',
      },
      likes: 0,
      comments: 0,
      shares: 0,
      createdAt: new Date(),
      location: location || undefined,
      tags,
      recipe: newRecipe,
    };

    addVideo(newVideo);
    alert('投稿しました！');
    
    // リセット
    setRecordedVideo(null);
    setTitle('');
    setDescription('');
    setLocation('');
    setTags([]);
    setHasRecipe(false);
    setRecipe(null);
    setRecipeTitle('');
    setIngredients([]);
    setInstructions([]);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">動画を作成</h1>

        {!recordedVideo ? (
          <div className="space-y-4">
            <div className="relative aspect-[9/16] bg-black rounded-lg overflow-hidden border border-white/20">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                muted
                playsInline
              />
              {!isRecording && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={startRecording}
                    className="w-20 h-20 bg-primary rounded-full flex items-center justify-center"
                  >
                    <Video className="w-10 h-10 text-white" />
                  </button>
                </div>
              )}
              {isRecording && (
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-2 bg-red-500 px-3 py-1 rounded-full">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    <span className="text-white text-sm">録画中</span>
                  </div>
                </div>
              )}
            </div>

            {isRecording && (
              <button
                onClick={stopRecording}
                className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold"
              >
                録画を停止
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative aspect-[9/16] bg-black rounded-lg overflow-hidden">
              <video
                src={recordedVideo}
                className="w-full h-full object-cover"
                controls
              />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">タイトル</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="動画のタイトルを入力"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">説明</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="動画の説明を入力"
                  rows={4}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:border-primary resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  場所
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="例: 東京都渋谷区"
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:border-primary"
                  />
                  <button
                    onClick={handleGetLocation}
                    disabled={gettingLocation}
                    className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary-dark transition-colors disabled:opacity-50 flex items-center gap-2"
                  >
                    <Navigation className="w-4 h-4" />
                    {gettingLocation ? '取得中...' : 'GPS'}
                  </button>
                </div>
              </div>

              {/* レシピセクション */}
              <div className="border-t border-white/10 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-semibold flex items-center gap-2">
                    <ChefHat className="w-4 h-4" />
                    レシピを追加
                  </label>
                  <button
                    onClick={handleToggleRecipe}
                    className={`px-3 py-1 rounded-lg text-sm font-semibold transition-colors ${
                      hasRecipe
                        ? 'bg-primary text-white'
                        : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {hasRecipe ? 'レシピあり' : 'レシピなし'}
                  </button>
                </div>

                {hasRecipe && (
                  <div className="space-y-4 bg-white/5 rounded-lg p-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        レシピタイトル
                      </label>
                      <input
                        type="text"
                        value={recipeTitle}
                        onChange={(e) => setRecipeTitle(e.target.value)}
                        placeholder="例: チーズケーキ"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">
                          調理時間（分）
                        </label>
                        <input
                          type="number"
                          value={cookingTime}
                          onChange={(e) => setCookingTime(parseInt(e.target.value) || 30)}
                          className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">
                          何人前
                        </label>
                        <input
                          type="number"
                          value={servingSize}
                          onChange={(e) => setServingSize(parseInt(e.target.value) || 2)}
                          className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">材料</label>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={ingredientInput}
                          onChange={(e) => setIngredientInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleAddIngredient()}
                          placeholder="材料を追加"
                          className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:border-primary"
                        />
                        <button
                          onClick={handleAddIngredient}
                          className="px-4 py-2 bg-primary text-white rounded-lg"
                        >
                          追加
                        </button>
                      </div>
                      <div className="space-y-1">
                        {ingredients.map((ingredient, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between bg-white/5 rounded px-3 py-2"
                          >
                            <span className="text-white text-sm">• {ingredient}</span>
                            <button
                              onClick={() => handleRemoveIngredient(ingredient)}
                              className="text-white/60 hover:text-primary"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">作り方</label>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={instructionInput}
                          onChange={(e) => setInstructionInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleAddInstruction()}
                          placeholder="手順を追加"
                          className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:border-primary"
                        />
                        <button
                          onClick={handleAddInstruction}
                          className="px-4 py-2 bg-primary text-white rounded-lg"
                        >
                          追加
                        </button>
                      </div>
                      <div className="space-y-2">
                        {instructions.map((instruction, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-2 bg-white/5 rounded px-3 py-2"
                          >
                            <span className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-semibold mt-0.5">
                              {index + 1}
                            </span>
                            <span className="flex-1 text-white text-sm">{instruction}</span>
                            <button
                              onClick={() => handleRemoveInstruction(index)}
                              className="text-white/60 hover:text-primary"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  タグ
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                    placeholder="タグを追加"
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:border-primary"
                  />
                  <button
                    onClick={handleAddTag}
                    className="px-4 py-2 bg-primary text-white rounded-lg"
                  >
                    追加
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 px-3 py-1 bg-white/10 rounded-full text-sm"
                    >
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-primary"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setRecordedVideo(null)}
                  className="flex-1 bg-white/10 text-white py-3 rounded-lg font-semibold"
                >
                  キャンセル
                </button>
                <button
                  onClick={handlePost}
                  className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold"
                >
                  投稿する
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <NavigationBar />
    </div>
  );
}
