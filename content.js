// English and Chinese share one list across the home page, research index and CV.
const interests=[
  'My research on first-order optimization is motivated by a broader question about the mathematics of intelligence. How do algorithms learn and make decisions with limited information and computation? I am interested in optimization dynamics and the geometry of decision-relevant information. I hope to test these ideas in production scheduling and industrial inspection.',
  '我从一阶优化算法出发，想理解智能背后的数学，尤其是有限的信息与计算资源如何限制学习和决策。我关心优化过程如何影响模型学到的规律，也在探索决策信息几何，研究哪些信息值得保留。我希望从工厂排产和质量检测中提炼问题，再用现场数据检验理论。'
]
const preprint={
  title:'Gradient Descent Beats the Silver Exponent in Fixed Dimension',
  url:'https://jianhaoma.github.io/assets/pdf/fixed_dim_gd_silver.pdf',
  authors:['Feite Yang and Jianhao Ma','杨非特、马鉴昊'],
  result:['We proved that for smooth convex problems in fixed dimension <i>d</i>, the optimal worst-case exponent for the last-iterate function gap of gradient descent with preset nonnegative step sizes exceeds the Silver exponent by 2<sup>−Θ(<i>d</i>)</sup>.',
    '我们证明，在任意固定维数 <i>d</i> 下求解光滑凸问题时，梯度下降法可用预设非负步长突破 Silver 指数。以末次迭代的函数值误差衡量，最坏情形收敛指数的最优增量为 2<sup>−Θ(<i>d</i>)</sup>。']
}
const entries=[
  {
    id:'dimension', kind:'research', art:'rays', ongoing:true,
    title:['Dimension and convergence','维数与收敛速度'],
    intro:['How does dimension limit the speed of first-order methods?','一阶算法的最优收敛速度如何随维数变化？'],
    summary:['Our gradient descent lower bound uses two families of rays. For a given step size schedule, what is the lowest dimension in which the final error can reach a specified threshold? I use smooth convex interpolation to study the geometry of these minimal examples.',
      '在梯度下降的下界证明中，我们沿两族射线构造了难例。给定步长序列，至少需要多少维才能使末次迭代误差达到指定阈值？我正用光滑凸插值刻画可实现的迭代轨迹，研究最低维的难例是否都具有与原构造相似的几何结构。'],
    body:[
      ['A race against the worst case','最坏情形下能有多快？','heading'],
      ['Choose a schedule of nonnegative step sizes before seeing the objective. An adversary then picks a smooth convex function and a starting point. We bound the gradient Lipschitz constant and the initial distance to a minimizer by one. Which schedule minimizes the worst possible function gap after T steps?','在看到目标函数之前，先选定一组非负步长。随后，对手选择一个光滑凸函数和一个初始点。令梯度的 Lipschitz 常数和初始点到某个最优点的距离都不超过 1。怎样选步长，才能让 T 步后最坏情形下的函数值误差尽可能小？'],
      [preprint.result[0],preprint.result[1]],
      ['How much room does a hard instance need?','一个难例至少需要多少维？','heading'],
      ['On a line, crossing a minimizer twice takes the algorithm back to a side it has visited. Gradients there must respect the order of earlier observations. In a plane the path can turn, which gives an adversary more freedom. Every observation must still come from one function.','在直线上，连续两次跨过最优点，就会回到先前访问过的一侧。这里的梯度要与先前的观测满足同一套次序约束。在平面中，轨迹可以转弯。对手有了更多排列观测点的方式，但所有观测仍须来自同一个函数。'],
      ['In our lower bound, we arranged iterates along two families of rays. I am now working backwards. Given the step sizes and a target for the final error, what is the smallest dimension in which that error can occur?','在下界证明中，我们沿两族射线构造了难例。现在我想反过来问，给定步长序列和末次迭代的误差阈值，至少要多少维才能让误差达到这个阈值？'],
      ['I use smooth convex interpolation to test whether a proposed trajectory can come from a single objective. Must every minimal-dimensional hard instance contain a geometric structure like the two families of rays?','我正用光滑凸插值检验一条轨迹上的函数值和梯度能否由同一个目标函数实现。最低维的难例是否都具有与这两族射线相似的几何结构？']
    ], related:'randomness'
  },
  {
    id:'randomness',kind:'research',art:'branches',ongoing:true,
    title:['Feedback and randomness','反馈与随机性'],
    intro:['When can feedback replace randomness?','反馈何时能够替代随机性？'],
    summary:['Can a deterministic algorithm that adapts step sizes to observed function values and gradients match the best convergence exponent of a randomly chosen schedule fixed in advance? I am studying how many random bits a single observation can save when choosing between two schedules.',
      '根据已观测的函数值和梯度确定步长，能否达到预先随机抽取步长序列的最优收敛指数？我正研究在两种步长序列之间选择时，若保持相同的最坏情形期望误差上界，一次反馈能节省多少随机比特。'],
    body:[
      ['Two ways to choose a step','两种选择步长的方式','heading'],
      ['One algorithm draws a random schedule before taking its first step. Another chooses each step size deterministically from the function values and gradients it has seen. Can the second algorithm match the best worst-case convergence exponent of the first?','一种算法在出发前随机抽取整张步长表。另一种算法每走一步，都根据已知的函数值和梯度确定下一步的步长。后一种算法能否达到前一种算法在最坏情形下的最优收敛指数？'],
      ['One function for both branches','两条分支，同一个函数','heading'],
      ['Suppose a function must be chosen before the coin is tossed. The two trajectories may visit different points, yet the values and gradients at all of those points must fit a single objective. Taking the worst case separately on each branch loses this restriction.','假设函数必须在抛硬币之前选定。两条轨迹可能访问不同的点，但这些点上的函数值与梯度必须同时符合一个目标函数。对两个分支分别取最坏情形，会丢掉这条限制。'],
      ['Imagine two possible objectives. One schedule loses one unit on the first and zero on the second. The other reverses those losses. A fair coin gives an expected loss of one half on either objective. If an observation distinguishes them in time, we can pick the better schedule without tossing the coin.','假设只有两个可能的目标函数。一张步长表在前者上损失 1，在后者上损失 0，另一张表的损失正好交换。抛一枚公平硬币，两种情形的期望损失都是一半。如果一次观测就能及时区分两个函数，我们可以直接选出更好的那张表。'],
      ['The value of one observation','一次反馈能节省多少随机比特？','heading'],
      ['I am studying the choice between two schedules after a shared history. Which observations tell us enough to make the choice deterministically? When several objectives remain possible, how many random bits can we save while keeping the same worst-case bound on expected error?','我正研究两种步长序列在一段共同的观测历史之后分叉的情形。哪些反馈足以让算法直接选定一条分支？当多个目标函数仍与观测相容时，要保持相同的最坏情形期望误差上界，一次反馈究竟能节省多少随机比特？']
    ],related:'decision'
  },
  {
    id:'decision',kind:'research',art:'boundary',ongoing:false,
    title:['Decision information geometry','决策信息几何'],
    intro:['How much information do we need to make a near-optimal decision?','做出足够好的决策，究竟需要知道多少信息？'],
    summary:['Different observations can justify the same step size. More generally, how much mutual information between state and action is needed to keep expected loss within ε of the full-information optimum? I want to understand how the geometry of payoff differences determines this tradeoff.',
      '不同的观测历史可能支持相同的步长选择。更一般地，若平均损失比完全知情时的最优值高出至多 ε，状态与行动之间的最小互信息是多少？我想从行动间收益差的几何结构和分布出发，刻画信息需求随精度提高而增长的速度。'],
    body:[
      ['Different histories, the same action','不同的历史，相同的决策','heading'],
      ['Two sequences of gradients can look quite different and still favor the same next step. Conversely, a tiny change in one observation can reverse the ranking of two schedules. Which differences are worth remembering?','两段梯度历史看起来很不一样，却可能支持同一个步长。反过来，一次观测里的细微差别，也可能让两张步长表的优劣次序颠倒。哪些差别值得记住？'],
      ['A budget for mistakes','允许犯多大的错？','heading'],
      ['Let S be the state, A the action and ℓ(S, A) the loss. Someone who observes S in full can choose a best action for each state. The extra loss from choosing A instead is','用 S 表示状态，A 表示行动，ℓ(S, A) 表示损失。完全知情时，可以为每个状态选取最好的行动。选取 A 所多付出的代价是'],
      ['Δ(S, A) = ℓ(S, A) − minₐ ℓ(S, a)','Δ(S, A) = ℓ(S, A) − minₐ ℓ(S, a)','formula'],
      ['For a fixed distribution of states, consider all randomized decision rules with expected extra loss at most ε. The smallest mutual information between state and action measures how much the action has to reveal about the state.','给定状态分布，考虑所有让平均额外损失不超过 ε 的随机决策规则。状态与行动之间的最小互信息，刻画了行动至少要透露多少有关状态的信息。'],
      ['R(ε) = inf { I(S; A) ∣ E[Δ(S, A)] ≤ ε }','R(ε) = inf { I(S; A) ∣ E[Δ(S, A)] ≤ ε }','formula'],
      ['Near a tie','当两个行动几乎打平','heading'],
      ['Near a decision boundary, it can be hard to tell which action wins, yet a mistake may cost very little. I want to study how quickly the payoff gap grows away from that boundary, how much probability lies near it, and how these two features shape R(ε) as ε shrinks.','在决策边界附近，两个行动的优劣可能很难分辨，选错的代价却很小。我想研究，离开边界后收益差增长得有多快，边界附近又集中了多少概率。这两者如何共同决定精度提高时的信息需求？']
    ],related:'network'
  },
  {
    id:'network',kind:'research',art:'orbit',ongoing:false,
    title:['Step sizes and implicit bias','步长与隐式偏好'],
    intro:['How does optimization shape what a model learns?','优化算法如何影响模型最终学到的规律？'],
    summary:['Even when two training runs fit the same data equally well, their predictions can differ. Starting with linear networks, I want to characterize which predictors are reachable by varying only the step sizes and when the resulting implicit bias improves generalization.',
      '即使训练误差相同，模型对新样本的预测也可能不同。我想从线性网络出发，刻画在数据和初始参数固定时，仅改变步长序列能够得到哪些预测函数，并研究这种隐式偏好何时有助于泛化。'],
    body:[
      ['A model small enough to solve by hand','从可以手算的模型开始','heading'],
      ['Let two scalar weights u and v predict their product. For a target a, write the residual as r = uv − a and the loss as r²/2. Gradient flow preserves the difference u² − v² because both squares have derivative −2uvr.','两个标量权重 u 和 v 的乘积作为预测。给定目标 a，记残差 r = uv − a，损失为 r²/2。梯度流下，两个平方项对时间的导数同为 −2uvr，所以差值 u² − v² 守恒。'],
      ['A discrete step','离散的一步','heading'],
      ['Update both weights simultaneously. With step size η the new weights are u′ = u − ηrv and v′ = v − ηru. Expanding the squares gives an exact identity.','同时更新两个权重。若步长为 η，新权重为 u′ = u − ηrv 和 v′ = v − ηru。展开平方就得到一个恒等式。'],
      ['u′² − v′² = (1 − η²r²)(u² − v²)','u′² − v′² = (1 − η²r²)(u² − v²)','formula'],
      ['The first-order terms cancel. The quadratic term can change the balance between layers even when the final product is still a. Different weights can therefore describe exactly the same predictor.','一次项抵消后，二次项足以改变两层权重之间的平衡。如果最终乘积都等于 a，权重虽然不同，给出的预测却完全一样。'],
      ['From weights to predictions','从权重到预测','heading'],
      ['Now suppose the training inputs span only part of the input space. Two linear networks that fit the data perfectly can disagree on a new input outside that span. With the data and initialization fixed, which predictors can we reach by changing only the step sizes? When does the resulting implicit bias help generalization?','再考虑训练样本只能张成输入空间一部分的情形。两个线性网络即使都能拟合全部训练样本，在这个子空间之外也可能给出不同的预测。固定数据和初始参数，只改变步长序列，能得到哪些预测函数？这种隐式偏好何时有助于泛化？']
    ],related:'atlas'
  }
]
